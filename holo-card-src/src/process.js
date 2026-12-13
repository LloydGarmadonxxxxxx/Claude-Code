// 一张图 → 深度、主体遮罩、补全的背景。全部在浏览器本地完成，图片不会上传。
export const AW = 720, AH = 1006;    // 画面工作分辨率（卡片比例）
import { SDW, SDH } from './shaders.js';
export const LW = SDW, LH = SDH;     // 深度/遮罩分辨率
export const PAD = 0.24;             // 背景向外延伸的比例（倾斜到最大也不穿帮）

// 模型库在运行时从 CDN 加载，不打进包里
const TF_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
let depthPipe = null, depthFailed = false, segModel = null, segFailed = false;

function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// 按卡片比例裁切（cover）
export function coverCanvas(src, sw, sh, w = AW, h = AH, zoom = 1) {
  const c = mk(w, h), g = c.getContext('2d');
  const s = Math.max(w / sw, h / sh) * zoom;
  const dw = sw * s, dh = sh * s;
  g.imageSmoothingQuality = 'high';
  g.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh);
  return { canvas: c, xf: [w / dw, h / dh, (dw - w) / 2 / dw, (dh - h) / 2 / dh] };
}

// 按画框取景：让图片铺满“看得见的窗口”，而不是整张卡（否则下面四分之一会被卡框挡住）
// 竖图偏向显示上半部分（脸通常在上面），窗口外用模糊的同图补满
export function frameCanvas(src, sw, sh, { fill = 'blur', w = AW, h = AH, shift = 0 } = {}) {
  const c = mk(w, h), g = c.getContext('2d');
  g.imageSmoothingQuality = 'high';
  const wx0 = .072 * w, wx1 = .928 * w, wy0 = .112 * h, wy1 = .738 * h;
  // 左右只留很少余量，竖图两侧的文字、人物不被裁掉；上下余量照旧（画框会遮住多出的部分）
  const ww = wx1 - wx0, wh = wy1 - wy0, m = 1.08, mx = 1.015;
  const s = Math.max(ww * mx / sw, wh * m / sh);
  const dw = sw * s, dh = sh * s;
  const dx = (wx0 + wx1) / 2 - dw / 2 + shift * ww;
  let dy = (wy0 + wy1) / 2 - dh / 2;
  if (dh > wh * m) {
    const top = wy0 - wh * (m - 1) / 2, extra = dh - wh * m;
    dy = top - extra * .22;
  }
  if (fill === 'blur') {
    const cs = Math.max(w / sw, h / sh) * 1.15;
    g.filter = 'blur(28px) brightness(.8)'; g.drawImage(src, (w - sw * cs) / 2, (h - sh * cs) / 2, sw * cs, sh * cs); g.filter = 'none';
  } else { g.fillStyle = fill; g.fillRect(0, 0, w, h); }
  g.drawImage(src, dx, dy, dw, dh);
  return { canvas: c };
}
function canvasToArr(c, W, H) {
  const d = mk(W, H), g = d.getContext('2d'); g.drawImage(c, 0, 0, W, H);
  const px = g.getImageData(0, 0, W, H).data, a = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) a[i] = px[i * 4] / 255;
  return a;
}
// 事先算好的遮罩/深度图（首页展示卡用，打开就有，不用等模型）
export function preparedMaps(maskImg, depthImg, shift = 0) {
  const mw = maskImg.naturalWidth || maskImg.width, mh = maskImg.naturalHeight || maskImg.height;
  const matte = canvasToArr(frameCanvas(maskImg, mw, mh, { fill: '#000', shift }).canvas, LW, LH);
  const dw = depthImg.naturalWidth || depthImg.width, dh = depthImg.naturalHeight || depthImg.height;
  const d = canvasToArr(frameCanvas(depthImg, dw, dh, { shift }).canvas, LW, LH);
  return { matte, depth: { d, w: LW, h: LH } };
}

// ---------- AI 深度 ----------
export async function loadDepthModel(onProgress) {
  if (depthPipe) return depthPipe;
  if (depthFailed) return null;
  try {
    const tf = await import(/* @vite-ignore */ TF_URL);
    tf.env.allowLocalModels = false;
    const files = {};
    const progress_callback = (p) => {
      if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let a = 0, b = 0; for (const k in files) { a += files[k][0]; b += files[k][1]; } onProgress?.(a / b, b); }
    };
    let device = 'wasm', dtype = 'q8';
    if (navigator.gpu) {
      try { const ad = await navigator.gpu.requestAdapter(); if (ad && ad.features.has('shader-f16')) { device = 'webgpu'; dtype = 'fp16'; } } catch (e) { }
    }
    try {
      depthPipe = await tf.pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', { device, dtype, progress_callback });
    } catch (e) {
      if (device !== 'wasm') depthPipe = await tf.pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', { device: 'wasm', dtype: 'q8', progress_callback });
      else throw e;
    }
    return depthPipe;
  } catch (e) {
    console.warn('深度模型加载失败，改用快速估算', e);
    depthFailed = true;
    return null;
  }
}

async function aiDepth(canvas, onProgress) {
  const pipe = await loadDepthModel(onProgress);
  if (!pipe) return null;
  const tf = await import(/* @vite-ignore */ TF_URL);
  const small = mk(518, Math.round(518 * AH / AW));
  small.getContext('2d').drawImage(canvas, 0, 0, small.width, small.height);
  const img = await tf.RawImage.fromCanvas(small);
  const out = await pipe(img);
  const t = out.predicted_depth;
  const [h, w] = t.dims.slice(-2);
  const src = t.data;
  // 缩放到 LW×LH（双线性）
  const d = new Float32Array(LW * LH);
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
    const fx = (x + .5) / LW * w - .5, fy = (y + .5) / LH * h - .5;
    const x0 = Math.max(0, Math.min(w - 1, Math.floor(fx))), y0 = Math.max(0, Math.min(h - 1, Math.floor(fy)));
    const x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), ax = Math.min(1, Math.max(0, fx - x0)), ay = Math.min(1, Math.max(0, fy - y0));
    d[y * LW + x] = (src[y0 * w + x0] * (1 - ax) + src[y0 * w + x1] * ax) * (1 - ay) + (src[y1 * w + x0] * (1 - ax) + src[y1 * w + x1] * ax) * ay;
  }
  return normalize(d);
}

// ---------- AI 抠主体（RMBG-1.4，专门分前景/背景，人物、动物、动漫、物体都能用） ----------
const SEG_ID = 'briaai/RMBG-1.4', SEG_S = 1024;
async function loadSegModel(onProgress) {
  if (segModel) return segModel;
  if (segFailed) return null;
  try {
    const tf = await import(/* @vite-ignore */ TF_URL);
    tf.env.allowLocalModels = false;
    const files = {};
    const progress_callback = (p) => {
      if (p.status === 'progress' && p.total) { files[p.file] = [p.loaded, p.total]; let a = 0, b = 0; for (const k in files) { a += files[k][0]; b += files[k][1]; } onProgress?.(a / b, b); }
    };
    segModel = await tf.AutoModel.from_pretrained(SEG_ID, { config: { model_type: 'custom' }, dtype: 'q8', device: 'wasm', progress_callback });
    return segModel;
  } catch (e) {
    console.warn('抠图模型加载失败，改用深度分层', e);
    segFailed = true;
    return null;
  }
}

// 返回 LW×LH 的前景概率（0..1），失败返回 null
async function aiMatte(canvas, onProgress) {
  if (window.__matteOverride) return window.__matteOverride(canvas, LW, LH);
  const model = await loadSegModel(onProgress);
  if (!model) return null;
  try {
    const tf = await import(/* @vite-ignore */ TF_URL);
    const c = mk(SEG_S, SEG_S), g = c.getContext('2d');
    g.imageSmoothingQuality = 'high'; g.drawImage(canvas, 0, 0, SEG_S, SEG_S);
    const px = g.getImageData(0, 0, SEG_S, SEG_S).data, n = SEG_S * SEG_S;
    const inp = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) { inp[i] = px[i * 4] / 255 - .5; inp[n + i] = px[i * 4 + 1] / 255 - .5; inp[2 * n + i] = px[i * 4 + 2] / 255 - .5; }
    const tensor = new tf.Tensor('float32', inp, [1, 3, SEG_S, SEG_S]);
    const out = await model({ input: tensor });
    const t = out.output || out[Object.keys(out)[0]];
    const [h, w] = t.dims.slice(-2), src = t.data;
    let lo = 1e9, hi = -1e9; for (let i = 0; i < src.length; i++) { lo = Math.min(lo, src[i]); hi = Math.max(hi, src[i]); }
    const sig = lo < -.01 || hi > 1.01;
    const a = new Float32Array(LW * LH);
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
      const fx = Math.min(w - 1, Math.max(0, (x + .5) / LW * w - .5)), fy = Math.min(h - 1, Math.max(0, (y + .5) / LH * h - .5));
      const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), ax = fx - x0, ay = fy - y0;
      let v = (src[y0 * w + x0] * (1 - ax) + src[y0 * w + x1] * ax) * (1 - ay) + (src[y1 * w + x0] * (1 - ax) + src[y1 * w + x1] * ax) * ay;
      if (sig) v = 1 / (1 + Math.exp(-v));
      a[y * LW + x] = v;
    }
    return a;
  } catch (e) { console.warn('抠图失败，改用深度分层', e); return null; }
}

// 小块孔洞（被主体完全包围、面积很小的背景）补回主体
function fillHoles(bin, w, h, maxArea) {
  const inv = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) inv[i] = bin[i] ? 0 : 1;
  const lab = new Int32Array(w * h).fill(-1), q = new Int32Array(w * h), out = new Uint8Array(bin);
  for (let s = 0; s < w * h; s++) {
    if (!inv[s] || lab[s] >= 0) continue;
    let qh = 0, qt = 0, border = false; q[qt++] = s; lab[s] = s; const list = [];
    while (qh < qt) { const i = q[qh++]; list.push(i); const x = i % w, y = (i / w) | 0; if (x === 0 || y === 0 || x === w - 1 || y === h - 1) border = true; const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]; for (const j of nb) if (j >= 0 && inv[j] && lab[j] < 0) { lab[j] = s; q[qt++] = j; } }
    if (!border && list.length < maxArea) for (const i of list) out[i] = 1;
  }
  return out;
}

function normalize(d) {
  const s = Array.from(d).sort((a, b) => a - b);
  const lo = s[Math.floor(s.length * .02)], hi = s[Math.floor(s.length * .995)];
  const out = new Float32Array(d.length);
  for (let i = 0; i < d.length; i++) out[i] = Math.min(1, Math.max(0, (d[i] - lo) / (hi - lo + 1e-6)));
  return out;
}

// ---------- 没有模型时的快速估算 ----------
function heuristicDepth(canvas) {
  const c = mk(LW, LH), g = c.getContext('2d'); g.drawImage(canvas, 0, 0, LW, LH);
  const px = g.getImageData(0, 0, LW, LH).data;
  const N = LW * LH, lab = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { lab[i * 3] = px[i * 4]; lab[i * 3 + 1] = px[i * 4 + 1]; lab[i * 3 + 2] = px[i * 4 + 2]; }
  // 取边框像素当作背景色样本
  const samples = [];
  const bw = Math.round(LW * .05);
  for (let y = 0; y < LH; y += 3) for (let x = 0; x < LW; x += 3) if (x < bw || x >= LW - bw || y < bw) samples.push(y * LW + x);
  const centers = [];
  for (let k = 0; k < 12; k++) centers.push(samples[Math.floor(k / 12 * samples.length)]);
  const sal = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    let best = 1e9;
    for (const s of centers) { const dr = lab[i * 3] - lab[s * 3], dg = lab[i * 3 + 1] - lab[s * 3 + 1], db = lab[i * 3 + 2] - lab[s * 3 + 2]; best = Math.min(best, dr * dr + dg * dg + db * db); }
    sal[i] = Math.sqrt(best);
  }
  const ns = normalize(sal);
  blur(ns, LW, LH, 4);
  const d = new Float32Array(N);
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
    const u = x / LW - .5, v = y / LH;
    const center = Math.exp(-(u * u) / .18);
    const i = y * LW + x;
    d[i] = .1 + .3 * v + .6 * ns[i] * center;
  }
  blur(d, LW, LH, 3);
  return normalize(d);
}

// ---------- 小工具 ----------
export function blur(a, w, h, r) {
  if (r < 1) return a;
  const tmp = new Float32Array(a.length);
  for (let pass = 0; pass < 2; pass++) {
    for (let y = 0; y < h; y++) { let s = 0; const row = y * w; for (let x = -r; x <= r; x++) s += a[row + Math.min(w - 1, Math.max(0, x))]; for (let x = 0; x < w; x++) { tmp[row + x] = s / (2 * r + 1); s += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)]; } }
    for (let x = 0; x < w; x++) { let s = 0; for (let y = -r; y <= r; y++) s += tmp[Math.min(h - 1, Math.max(0, y)) * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = s / (2 * r + 1); s += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x]; } }
  }
  return a;
}

// 推拉填补：known 为 0 的地方用周围已知值平滑补全。chans: 通道数
function pushPull(vals, known, w, h, chans) {
  const levels = [{ v: vals, k: known, w, h }];
  while (levels[levels.length - 1].w > 2 && levels[levels.length - 1].h > 2) {
    const L = levels[levels.length - 1];
    const nw = Math.ceil(L.w / 2), nh = Math.ceil(L.h / 2);
    const nv = new Float32Array(nw * nh * chans), nk = new Float32Array(nw * nh);
    for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
      let ks = 0; const acc = [0, 0, 0, 0];
      for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
        const sx = Math.min(L.w - 1, x * 2 + dx), sy = Math.min(L.h - 1, y * 2 + dy), si = sy * L.w + sx, k = L.k[si];
        ks += k; for (let c = 0; c < chans; c++) acc[c] += L.v[si * chans + c] * k;
      }
      const o = y * nw + x;
      nk[o] = Math.min(1, ks);
      for (let c = 0; c < chans; c++) nv[o * chans + c] = ks > 0 ? acc[c] / ks : 0;
    }
    levels.push({ v: nv, k: nk, w: nw, h: nh });
  }
  for (let li = levels.length - 2; li >= 0; li--) {
    const L = levels[li], C = levels[li + 1];
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
      const i = y * L.w + x, k = L.k[i];
      if (k >= 1) continue;
      const fx = Math.min(C.w - 1, Math.max(0, (x + .5) / 2 - .5)), fy = Math.min(C.h - 1, Math.max(0, (y + .5) / 2 - .5));
      const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(C.w - 1, x0 + 1), y1 = Math.min(C.h - 1, y0 + 1), ax = fx - x0, ay = fy - y0;
      for (let c = 0; c < chans; c++) {
        const v = (C.v[(y0 * C.w + x0) * chans + c] * (1 - ax) + C.v[(y0 * C.w + x1) * chans + c] * ax) * (1 - ay) + (C.v[(y1 * C.w + x0) * chans + c] * (1 - ax) + C.v[(y1 * C.w + x1) * chans + c] * ax) * ay;
        L.v[i * chans + c] = L.v[i * chans + c] * k + v * (1 - k);
      }
      L.k[i] = 1;
    }
  }
  return levels[0].v;
}

function otsu(d, mask) {
  const bins = 64, hist = new Float32Array(bins); let n = 0;
  for (let i = 0; i < d.length; i++) { if (mask && !mask[i]) continue; hist[Math.min(bins - 1, Math.floor(d[i] * bins))]++; n++; }
  let sum = 0; for (let i = 0; i < bins; i++) sum += i * hist[i];
  let sB = 0, wB = 0, best = 0, th = bins / 2;
  for (let i = 0; i < bins; i++) { wB += hist[i]; if (!wB) continue; const wF = n - wB; if (!wF) break; sB += i * hist[i]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > best) { best = v; th = i; } }
  return (th + .5) / bins;
}

function components(bin, w, h, minArea) {
  const lab = new Int32Array(w * h).fill(-1), keep = new Uint8Array(w * h); const q = new Int32Array(w * h);
  for (let s = 0; s < w * h; s++) {
    if (!bin[s] || lab[s] >= 0) continue;
    let qh = 0, qt = 0; q[qt++] = s; lab[s] = s; const list = [];
    while (qh < qt) { const i = q[qh++]; list.push(i); const x = i % w, y = (i / w) | 0; const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]; for (const j of nb) if (j >= 0 && bin[j] && lab[j] < 0) { lab[j] = s; q[qt++] = j; } }
    if (list.length >= minArea) for (const i of list) keep[i] = 1;
  }
  return keep;
}

// 两遍倒角距离变换（像素单位）
function distInside(bin, w, h) {
  const INF = 1e9, d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = bin[i] ? INF : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!d[i]) continue; let m = d[i]; if (x > 0) m = Math.min(m, d[i - 1] + 1); if (y > 0) m = Math.min(m, d[i - w] + 1); if (x > 0 && y > 0) m = Math.min(m, d[i - w - 1] + 1.414); if (x < w - 1 && y > 0) m = Math.min(m, d[i - w + 1] + 1.414); d[i] = m; }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; if (!d[i]) continue; let m = d[i]; if (x < w - 1) m = Math.min(m, d[i + 1] + 1); if (y < h - 1) m = Math.min(m, d[i + w] + 1); if (x < w - 1 && y < h - 1) m = Math.min(m, d[i + w + 1] + 1.414); if (x > 0 && y < h - 1) m = Math.min(m, d[i + w - 1] + 1.414); d[i] = m; }
  return d;
}

function scaleUp(a, w, h, W, H) {
  const o = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const fx = Math.min(w - 1, Math.max(0, (x + .5) / W * w - .5)), fy = Math.min(h - 1, Math.max(0, (y + .5) / H * h - .5));
    const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), ax = fx - x0, ay = fy - y0;
    o[y * W + x] = (a[y0 * w + x0] * (1 - ax) + a[y0 * w + x1] * ax) * (1 - ay) + (a[y1 * w + x0] * (1 - ax) + a[y1 * w + x1] * ax) * ay;
  }
  return o;
}

const sleep = () => new Promise(r => setTimeout(r, 0));

// ---------- 主流程 ----------
// 返回 { art, artBlur, bg, bgBlur, subjData(Uint8 RGBA LW×LH，自下而上), bgDepth(Uint8 R, 自下而上), bgW, bgH, depthSource, maskBox }
export async function processArt(artCanvas, { depth: givenDepth, matte: givenMatte, onStage } = {}) {
  let d, source = 'ai';
  if (givenDepth) { d = givenDepth.w === LW ? givenDepth.d : scaleUp(givenDepth.d, givenDepth.w, givenDepth.h, LW, LH); source = 'given'; }
  // 抠图和深度两个模型同时下载，第一次打开少等一半
  const mattePromise = givenMatte ? Promise.resolve(givenMatte) : givenDepth ? Promise.resolve(null) : aiMatte(artCanvas, (p, total) => onStage?.('download2', p, total));
  if (givenDepth) {}
  else {
    onStage?.('depth', 0);
    d = window.__depthOverride ? window.__depthOverride(artCanvas, LW, LH) : await aiDepth(artCanvas, (p, total) => onStage?.('download', p, total));
    if (!d) { d = heuristicDepth(artCanvas); source = 'quick'; }
  }
  onStage?.('mask', 0); await sleep();
  const N = LW * LH;
  const ds = new Float32Array(d); blur(ds, LW, LH, 1);
  let matte = null;
  matte = await mattePromise;
  if (matte) {
    let area = 0; for (let i = 0; i < N; i++) area += matte[i] > .5 ? 1 : 0; area /= N;
    if (area < .02 || area > .88) matte = null;   // 没有明确主体（风景）或主体占满全图：只用深度
  }
  onStage?.('mask', 0); await sleep();

  let t, keep, soft;
  if (matte) {
    // 用抠图结果分主体：主体内部再深也不会被挖空
    let bin = new Uint8Array(N); for (let i = 0; i < N; i++) bin[i] = matte[i] > .5 ? 1 : 0;
    bin = components(bin, LW, LH, N * .003);
    keep = fillHoles(bin, LW, LH, N * .006);
    soft = new Float32Array(N);
    for (let i = 0; i < N; i++) soft[i] = keep[i] ? Math.max(matte[i], bin[i] ? 0 : 1) : Math.min(matte[i], .45);
    // 主体深度的下限：取主体里偏远的那 12%，防止身上出现凹坑
    const sv = []; for (let i = 0; i < N; i++) if (keep[i]) sv.push(ds[i]); sv.sort((a, b) => a - b);
    // 深度识别可能把主体的一大块（深色衣服、逆光）当成很远：以主体的中位深度为准，最多只允许往里收一点
    const med = sv.length ? sv[Math.floor(sv.length * .6)] : .6;
    for (let i = 0; i < N; i++) if (keep[i]) ds[i] = Math.max(ds[i], med - .03);
    t = med - .03;
    // 主体至少比四周背景近一点
    let bgHi = 0; const bv = []; for (let i = 0; i < N; i++) if (!keep[i]) bv.push(ds[i]); bv.sort((a, b) => a - b);
    if (bv.length) bgHi = bv[Math.floor(bv.length * .9)];
    t = Math.max(t, Math.min(.92, bgHi + .06));
  } else if (source === 'quick') {
    // 两个识别都用不了时，不硬分主体（避免奇怪的融化感），整张图做轻微的远近
    t = 1; keep = new Uint8Array(N); soft = new Float32Array(N);
    let m = 0; for (let i = 0; i < N; i++) m += ds[i]; m /= N;
    for (let i = 0; i < N; i++) ds[i] = m + (ds[i] - m) * .25;
  } else {
    // 主体阈值（Otsu），限定前景比例
    t = otsu(ds);
    const sorted = Array.from(ds).sort((a, b) => a - b);
    const pAt = f => sorted[Math.min(N - 1, Math.floor(N * f))];
    const frac = ds.filter(v => v > t).length / N;
    if (frac > .62) t = pAt(.45); if (frac < .06) t = pAt(.88);
    const bin = new Uint8Array(N);
    for (let i = 0; i < N; i++) bin[i] = ds[i] > t ? 1 : 0;
    keep = fillHoles(components(bin, LW, LH, N * .012), LW, LH, N * .01);
    soft = new Float32Array(N);
    for (let i = 0; i < N; i++) soft[i] = keep[i] ? Math.min(1, Math.max(0, (ds[i] - t + .035) / .07)) : 0;
    blur(soft, LW, LH, 1);
  }
  // 留给补全的洞（稍微扩大，去掉边缘光晕）
  const hole = new Float32Array(N); for (let i = 0; i < N; i++) hole[i] = Math.max(keep[i], soft[i] > (matte ? .03 : .1) ? 1 : 0);
  blur(hole, LW, LH, matte ? 8 : 5);
  const holeK = new Float32Array(N); for (let i = 0; i < N; i++) holeK[i] = hole[i] > .08 ? 0 : 1;

  // 背景深度：洞里用周围补全，再压到主体之后
  const bgD = pushPull(new Float32Array(ds), new Float32Array(holeK), LW, LH, 1);
  let sAvg = 0, sN = 0; for (let i = 0; i < N; i++) if (keep[i]) { sAvg += ds[i]; sN++; } sAvg = sN ? sAvg / sN : .7;
  for (let i = 0; i < N; i++) bgD[i] = Math.min(bgD[i], t * .98);
  blur(bgD, LW, LH, 5);
  // 主体深度：向外延伸，边缘过渡更顺
  const subK = new Float32Array(N); for (let i = 0; i < N; i++) subK[i] = soft[i] > .5 ? 1 : 0;
  const subIn = new Float32Array(ds); for (let i = 0; i < N; i++) subIn[i] = Math.max(subIn[i], t);
  const subD = pushPull(subIn, new Float32Array(subK), LW, LH, 1);
  const dist = distInside(subK, LW, LH);
  let maxD = 1; for (let i = 0; i < N; i++) maxD = Math.max(maxD, dist[i]);
  const dn = Math.min(maxD, 40);
  // 压缩主体内部的远近差，减少倾斜时的拉丝；再按离边缘的距离鼓起一点，平面插画也有体积
  const vol = Math.min(maxD, 70);
  // 大的远近（身体前后）压缩，细的起伏（五官、衣褶、身体曲线）保留并加强
  const low = new Float32Array(subD); blur(low, LW, LH, 14);
  // 快速估算的深度只是按亮度猜的，细节不可信，就不加强
  const detGain = source === 'quick' ? 0 : 1;
  const detA = new Float32Array(N);
  for (let i = 0; i < N; i++) detA[i] = Math.max(-.06, Math.min(.08, (subD[i] - low[i]) * detGain)) * Math.min(1, Math.max(0, (dist[i] - 4) / 16));
  blur(detA, LW, LH, 3);
  for (let i = 0; i < N; i++) {
    const k = Math.min(1, dist[i] / vol), bulge = Math.sqrt(k * (2 - k));
    const det = 0;   // 细节只用来打光，不推动几何（推几何会让细长部分弯曲、撕裂）
    subD[i] = Math.max(t, sAvg + (low[i] - sAvg) * .6) + bulge * .1 + det;
  }
  blur(subD, LW, LH, 1);
  // 主体范围
  let minX = LW, minY = LH, maxX = 0, maxY = 0, cnt = 0;
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) if (subK[y * LW + x]) { cnt++; minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }

  // 细节起伏图：只给光影用
  const detData = new Uint8Array(N * 4);
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
    const i = y * LW + x, o = ((LH - 1 - y) * LW + x) * 4;
    const v = Math.round(Math.max(0, Math.min(1, .5 + detA[i] * 5)) * 255);
    detData[o] = v; detData[o + 1] = v; detData[o + 2] = v; detData[o + 3] = 255;
  }
  // 打包主体数据：R 深度 G 遮罩 B 补全洞 A 离边缘距离
  const subjData = new Uint8Array(N * 4);
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
    const i = y * LW + x, o = ((LH - 1 - y) * LW + x) * 4;
    subjData[o] = Math.round(subD[i] * 255); subjData[o + 1] = Math.round(soft[i] * 255);
    subjData[o + 2] = Math.round(Math.min(1, hole[i] * 1.5) * 255); subjData[o + 3] = Math.round(Math.min(1, dist[i] / dn) * 255);
  }
  onStage?.('fill', 0); await sleep();

  // ---------- 补全背景颜色（向外延伸 PAD） ----------
  const BW = Math.round(AW * .6 * (1 + 2 * PAD)), BH = Math.round(AH * .6 * (1 + 2 * PAD));
  const ox = Math.round(BW * PAD / (1 + 2 * PAD)), oy = Math.round(BH * PAD / (1 + 2 * PAD));
  const iw = BW - 2 * ox, ih = BH - 2 * oy;
  const bc = mk(BW, BH), bg = bc.getContext('2d');
  bg.drawImage(artCanvas, ox, oy, iw, ih);
  const bpx = bg.getImageData(0, 0, BW, BH).data;
  const holeUp = scaleUp(hole, LW, LH, iw, ih);
  const vals = new Float32Array(BW * BH * 3), known = new Float32Array(BW * BH);
  for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) {
    const i = y * BW + x;
    vals[i * 3] = bpx[i * 4]; vals[i * 3 + 1] = bpx[i * 4 + 1]; vals[i * 3 + 2] = bpx[i * 4 + 2];
    const xx = x - ox, yy = y - oy;
    if (xx >= 0 && yy >= 0 && xx < iw && yy < ih) known[i] = holeUp[yy * iw + xx] > .08 ? 0 : 1;
  }
  const filled = pushPull(vals, known, BW, BH, 3);
  // 洞里不要一整块平均色：混进一层很虚的原图，倾斜露出来时像景深里的背景，识别出问题时画面也还在
  {
    const sc = mk(BW, BH), sg2 = sc.getContext('2d');
    sg2.filter = 'blur(26px)'; sg2.drawImage(artCanvas, ox, oy, iw, ih); sg2.filter = 'none';
    const sp = sg2.getImageData(0, 0, BW, BH).data;
    for (let y = oy; y < oy + ih; y++) for (let x = ox; x < ox + iw; x++) {
      const i = y * BW + x; if (known[i]) continue;
      for (let c = 0; c < 3; c++) filled[i * 3 + c] = filled[i * 3 + c] * .55 + sp[i * 4 + c] * .78 * .45;
    }
  }
  // 原图区域保持清晰，补全区域保持平滑
  // 补出来的地方加上和原图差不多的细颗粒，不像一块抹平的色块
  let gs = 0, gn = 0;
  for (let y = 1; y < BH - 1; y += 3) for (let x = 1; x < BW - 1; x += 3) {
    const i = y * BW + x; if (!known[i] || !known[i + 1]) continue;
    const a = vals[i * 3] + vals[i * 3 + 1] + vals[i * 3 + 2], b = vals[(i + 1) * 3] + vals[(i + 1) * 3 + 1] + vals[(i + 1) * 3 + 2];
    gs += (a - b) * (a - b) / 9; gn++;
  }
  const grain = Math.min(14, Math.sqrt(gs / Math.max(1, gn)) * .5);
  const out = bg.createImageData(BW, BH);
  let seed = 7;
  for (let i = 0; i < BW * BH; i++) {
    seed = (seed * 16807) % 2147483647;
    const nz = known[i] ? 0 : ((seed / 2147483647) - .5) * 2 * grain;
    out.data[i * 4] = filled[i * 3] + nz; out.data[i * 4 + 1] = filled[i * 3 + 1] + nz; out.data[i * 4 + 2] = filled[i * 3 + 2] + nz; out.data[i * 4 + 3] = 255;
  }
  bg.putImageData(out, 0, 0);
  // 外延区域再柔化，避免拉丝
  const ext = mk(BW, BH), eg = ext.getContext('2d');
  eg.filter = 'blur(14px)'; eg.drawImage(bc, 0, 0); eg.filter = 'none';
  eg.save(); eg.beginPath(); eg.rect(ox + 6, oy + 6, iw - 12, ih - 12); eg.clip(); eg.drawImage(bc, 0, 0); eg.restore();
  // 洞里加一点纹理颗粒，不显得太假
  const bgBlur = mk(Math.round(BW / 2), Math.round(BH / 2)), bbg = bgBlur.getContext('2d');
  bbg.filter = 'blur(6px)'; bbg.drawImage(ext, 0, 0, bgBlur.width, bgBlur.height);

  // 背景深度（同样外延）
  const PW = Math.round(LW * (1 + 2 * PAD)), PH = Math.round(LH * (1 + 2 * PAD));
  const pox = Math.round((PW - LW) / 2), poy = Math.round((PH - LH) / 2);
  const pv = new Float32Array(PW * PH), pk = new Float32Array(PW * PH);
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const i = (y + poy) * PW + x + pox; pv[i] = bgD[y * LW + x]; pk[i] = 1; }
  const pd = pushPull(pv, pk, PW, PH, 1);
  blur(pd, PW, PH, 3);
  for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const i = (y + poy) * PW + x + pox; pd[i] = pd[i] * .5 + bgD[y * LW + x] * .5; }
  const bgDepth = new Uint8Array(PW * PH * 4);
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) { const o = ((PH - 1 - y) * PW + x) * 4; const v = Math.round(pd[y * PW + x] * 255); bgDepth[o] = v; bgDepth[o + 1] = v; bgDepth[o + 2] = v; bgDepth[o + 3] = 255; }

  // 主体边缘去掉背景色（头发丝之类的半透明边不带一圈背景光晕）
  let subjArt = artCanvas;
  if (matte) {
    subjArt = mk(AW, AH); const sg = subjArt.getContext('2d'); sg.drawImage(artCanvas, 0, 0);
    const bgc = mk(AW, AH), bgg = bgc.getContext('2d'); bgg.drawImage(bc, ox, oy, iw, ih, 0, 0, AW, AH);
    const A = scaleUp(soft, LW, LH, AW, AH);
    const im = sg.getImageData(0, 0, AW, AH), bp = bgg.getImageData(0, 0, AW, AH).data, P = im.data;
    for (let i = 0; i < AW * AH; i++) {
      const a = A[i]; if (a <= .06 || a >= .96) continue;
      for (let c = 0; c < 3; c++) { const v = (P[i * 4 + c] - (1 - a) * bp[i * 4 + c]) / a; P[i * 4 + c] = Math.max(0, Math.min(255, P[i * 4 + c] * .35 + v * .65)); }
    }
    sg.putImageData(im, 0, 0);
  }

  // 主体虚化版
  const artBlur = mk(AW / 2, AH / 2), abg = artBlur.getContext('2d');
  abg.filter = 'blur(5px)'; abg.drawImage(artCanvas, 0, 0, AW / 2, AH / 2);

  onStage?.('done', 1);
  return {
    art: subjArt, artBlur, bg: ext, bgBlur, subjData, detData, bgDepth, bgW: PW, bgH: PH,
    threshold: t, avgSubj: sAvg, depthSource: source, matte: !!matte,
    box: cnt ? { u0: minX / LW, u1: maxX / LW, v0: 1 - maxY / LH, v1: 1 - minY / LH } : null
  };
}
