import { Grove } from './scene.js?v=1797835427';
import { makeMatrix, drawCode, decodeImageFile, byteLength, hashString, MAX_BYTES } from './qr.js?v=1797835427';
import { SEASONS, ORDER, seasonByDate } from './seasons.js?v=1797835427';
import { SkyLayer, paintSky, paintGlare } from './sky.js?v=1797835427';

const $ = (id) => document.getElementById(id);
let canvas = $('stage');
const input = $('content');
const dock = $('dock');
const hint = $('hint');
const sw = document.querySelector('.switch');

const pageUrl = location.origin + location.pathname;

// ---------- 状态 ----------
const state = {
  text: pageUrl,
  season: seasonByDate(),
  mode: 'flat',
};

// 链接里带的内容（分享出来的树）
(function readHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  const c = h.get('c');
  if (c) {
    try {
      const b = atob(c.replace(/-/g, '+').replace(/_/g, '/'));
      const bytes = Uint8Array.from(b, (ch) => ch.charCodeAt(0));
      state.text = new TextDecoder().decode(bytes);
      state.mode = 'tree';
      // 别人打开分享出来的链接：只留码/树切换和四个季节
      document.documentElement.classList.add('shared');
    } catch (e) { /* 忽略坏链接 */ }
  }
  const s = h.get('s');
  if (s && SEASONS[s]) state.season = s;
})();

if (location.search.includes('debug')) {
  window.addEventListener('error', (e) => toast('错误：' + e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno, 20000));
  window.addEventListener('unhandledrejection', (e) => toast('错误：' + (e.reason && e.reason.message), 20000));
}

// 浏览器不支持 3D 时，退回到平面码（生成、识别、保存照样能用）
class Flat2D {
  constructor(cv) { this.canvas = cv; this.ctx = cv.getContext('2d'); this.dockPx = 0; this.is2D = true; }
  build(m, season, seed) { this.img = drawCode(m, season.flat, 900, { finder: season.finder, seed }); }
  rebuild(m, season, seed) { this.build(m, season, seed); }
  setMode() {}
  update() {}
  drag() {}
  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = innerWidth * dpr; this.canvas.height = innerHeight * dpr;
    this.dpr = dpr;
  }
  render() {
    const g = this.ctx, d = this.dpr || 1;
    if (!this.img || !g) return;
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, innerWidth, innerHeight);
    const availH = innerHeight - this.dockPx;
    const size = Math.min(innerWidth * 0.86, availH * 0.8);
    g.drawImage(this.img, (innerWidth - size) / 2, (availH - size) / 2 + 10, size, size);
  }
  snapshot(w, h) {
    const out = document.createElement('canvas'); out.width = w; out.height = h;
    const s = Math.min(w, h) * 0.8;
    out.getContext('2d').drawImage(this.img, (w - s) / 2, (h - s) / 2, s, s);
    return out;
  }
}

let grove;
try {
  grove = new Grove(canvas);
} catch (e) {
  const fresh = canvas.cloneNode(false);
  canvas.replaceWith(fresh);
  canvas = fresh;
  grove = new Flat2D(fresh);
  grove.resize();
  setTimeout(() => toast('这个浏览器打不开 3D 画面，先显示平面二维码。生成、识别和保存都还能用。', 6000), 300);
}
window.__grove = grove;
grove.maxDpr = 2;

function matrixFor(text) {
  return makeMatrix(text);
}

let matrix = matrixFor(state.text);
input.value = state.text;

function seed() { return hashString(state.text + '|' + state.season); }

function measureDock() {
  const r = dock.getBoundingClientRect();
  const h = window.innerHeight - r.top + 8;
  grove.dockPx = h + 26;
  document.documentElement.style.setProperty('--dock-h', `${window.innerHeight - r.top}px`);
}

// ---------- 季节按钮 ----------
const chipsEl = $('seasons');
for (const k of ORDER) {
  const s = SEASONS[k];
  const b = document.createElement('button');
  b.className = 'chip';
  b.setAttribute('role', 'radio');
  b.dataset.key = k;
  const px = [s.flat[0], s.leaves[0], s.grass[0], s.flat[2]];
  b.innerHTML = `<span class="px">${px.map((c) => `<i style="background:${c}"></i>`).join('')}</span>${s.zh}<small>${s.name}</small>`;
  b.addEventListener('click', () => setSeason(k));
  chipsEl.appendChild(b);
}

function paintSeasonUI() {
  for (const b of chipsEl.children) b.setAttribute('aria-checked', b.dataset.key === state.season ? 'true' : 'false');
  const s = SEASONS[state.season];
  document.documentElement.style.setProperty('--s1', s.flat[0]);
  document.documentElement.style.setProperty('--s2', s.leaves[0]);
}

function setSeason(k) {
  if (k === state.season) return;
  state.season = k;
  paintSeasonUI();
  grove.rebuild(matrix, SEASONS[k], seed());
  skyLayer.set(SEASONS[k]);
  if (state.mode === 'tree' && !document.documentElement.classList.contains('shared')) toast(SEASONS[k].hint);
}

// ---------- 模式 ----------
function setMode(mode) {
  state.mode = mode;
  grove.setMode(mode);
  sw.classList.toggle('tree', mode === 'tree');
  $('btnFlat').setAttribute('aria-selected', mode === 'flat');
  $('btnTree').setAttribute('aria-selected', mode === 'tree');
  hint.textContent = mode === 'tree' ? '拖动可以转着看 · 轻点变回二维码' : '轻点画面，码会长成一棵树';
}
$('btnFlat').addEventListener('click', () => setMode('flat'));
$('btnTree').addEventListener('click', () => setMode('tree'));

// ---------- 内容 ----------
function applyText(text, { quiet } = {}) {
  text = text.trim();
  if (!text) return false;
  const bytes = byteLength(text);
  if (bytes > MAX_BYTES) {
    toast(`内容太长了（${bytes} 字节）。一个二维码最多装约 ${MAX_BYTES} 字节，可以把长内容换成一个链接。`);
    return false;
  }
  if (text === state.text) return true;
  state.text = text;
  matrix = matrixFor(text);
  grove.rebuild(matrix, SEASONS[state.season], seed());
  if (!quiet) history.replaceState(null, '', pageUrl);
  return true;
}

let typingTimer = 0;
input.addEventListener('input', () => {
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => applyText(input.value, { quiet: false }), 420);
});
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    clearTimeout(typingTimer);
    if (applyText(input.value)) { input.blur(); setMode('tree'); }
  }
});

// 照片：从图里认出二维码
$('btnPhoto').addEventListener('click', () => $('filePhoto').click());
$('btnFile').addEventListener('click', () => $('fileAny').click());

async function handlePhoto(file) {
  toast('正在找照片里的二维码…', 8000);
  try {
    const text = await decodeImageFile(file);
    if (!text) {
      toast('这张照片里没找到二维码。换一张清楚点、码完整露出来的试试。');
      return;
    }
    input.value = text;
    if (applyText(text)) {
      toast(`认出来了：${short(text)}`);
      setMode('tree');
    }
  } catch (e) {
    toast('这张图片打不开，换一张试试。');
  }
}

async function handleFile(file) {
  if (file.type.startsWith('image/')) return handlePhoto(file);
  if (file.size > MAX_BYTES * 4) {
    toast(`这个文件有 ${(file.size / 1024).toFixed(1)} KB，二维码装不下（最多约 1 KB 文字）。可以先传到网盘，再把链接贴进来。`);
    return;
  }
  const text = (await file.text()).trim();
  if (!text || /\u0000/.test(text)) {
    toast('这个文件不是文字，二维码装不下。图片请用相机按钮导入。');
    return;
  }
  input.value = text;
  if (applyText(text)) toast(`已把「${file.name}」的内容做成二维码`);
}

$('filePhoto').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) handlePhoto(f); });
$('fileAny').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) handleFile(f); });

// 拖进来的图片/文件也能用
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => {
  e.preventDefault();
  const f = e.dataTransfer.files[0];
  if (f) handleFile(f);
});
// 粘贴截图
window.addEventListener('paste', (e) => {
  const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
  if (item) { e.preventDefault(); handlePhoto(item.getAsFile()); }
});

function short(t) { return t.length > 40 ? t.slice(0, 38) + '…' : t; }

// ---------- 保存 ----------
function download(canvasEl, name) {
  return new Promise((resolve) => {
    canvasEl.toBlob(async (blob) => {
      const file = new File([blob], name, { type: 'image/png' });
      // 手机上优先用系统分享面板保存到相册
      if (/Android|iPhone|iPad/i.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: '码上开花' }); resolve(); return; } catch (e) { if (e.name === 'AbortError') { resolve(); return; } }
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      resolve();
    }, 'image/png');
  });
}

function codeCanvas(size = 1200) {
  const s = SEASONS[state.season];
  return drawCode(matrix, s.flat, size, { finder: s.finder, seed: seed() });
}

$('btnSaveCode').addEventListener('click', async () => {
  await download(codeCanvas(1200), `qr-${state.season}.png`);
  toast('码图已保存。四周的白边别裁掉，扫起来更稳。');
});

function makePoster() {
  const W = 1080, H = 1440;
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const g = out.getContext('2d');
  g.fillStyle = '#f1ebdf'; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(42,37,32,0.12)';
  for (let y = 11; y < H; y += 24) for (let x = 11; x < W; x += 24) g.fillRect(x, y, 2, 2);
  const shot = grove.snapshot(W, 1060, 'tree');
  const sky = SEASONS[state.season].sky;
  if (sky && grove.m !== undefined) {
    // 海报上半部分铺满天空，下边慢慢淡回纸色
    const sc = document.createElement('canvas'); sc.width = W; sc.height = 1110;
    paintSky(sc.getContext('2d'), W, 1110, sky, 7);
    const fade = sc.getContext('2d');
    fade.globalCompositeOperation = 'destination-out';
    const fg = fade.createLinearGradient(0, 960, 0, 1110);
    fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(0,0,0,1)');
    fade.fillStyle = fg; fade.fillRect(0, 960, W, 150);
    g.drawImage(sc, 0, 0);
    g.drawImage(shot, 0, 30);
    const gc = document.createElement('canvas'); gc.width = W; gc.height = 1110;
    paintGlare(gc.getContext('2d'), W, 1110, sky);
    g.drawImage(gc, 0, 0);
  } else {
    g.drawImage(shot, 0, 30);
  }
  const s = SEASONS[state.season];
  // 底部的标签
  const y0 = 1110;
  g.fillStyle = '#fbf8f1';
  roundRect(g, 48, y0, W - 96, 290, 22); g.fill();
  g.strokeStyle = '#d9d0c0'; g.lineWidth = 2; g.stroke();
  const code = codeCanvas(560);
  g.drawImage(code, W - 96 - 262, y0 + 14, 262, 262);
  g.fillStyle = '#2a2520';
  g.font = '800 58px "Noto Serif SC","Songti SC","STSong",serif';
  g.fillText('码上开花', 92, y0 + 92);
  const tw = g.measureText('码上开花').width;
  g.font = '500 26px "Iowan Old Style","Palatino Linotype",Palatino,"Noto Serif",Georgia,serif';
  g.fillStyle = '#8a8172';
  g.fillText('Kɪɴɢ', 92 + tw + 22, y0 + 92);
  g.fillStyle = '#2a2520';
  g.font = '700 30px "Noto Serif SC","Songti SC",serif';
  g.fillStyle = s.flat[0];
  g.fillText(`${s.zh} · ${s.name}`, 92, y0 + 146);
  g.fillStyle = '#6d655a';
  g.font = '26px ui-monospace, Menlo, monospace';
  wrap(g, state.text, 92, y0 + 200, W - 96 - 262 - 92 - 40, 34, 2);
  g.font = '22px system-ui, sans-serif';
  g.fillStyle = '#8a8172';
  g.fillText('扫右边的码', 92, y0 + 268);
  return out;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function wrap(g, text, x, y, maxW, lh, maxLines) {
  let line = '', lines = 0;
  for (const ch of text) {
    if (g.measureText(line + ch).width > maxW) {
      lines++;
      if (lines >= maxLines) { g.fillText(line.slice(0, -1) + '…', x, y); return; }
      g.fillText(line, x, y); y += lh; line = ch;
    } else line += ch;
  }
  g.fillText(line, x, y);
}

$('btnSavePoster').addEventListener('click', async (e) => {
  const b = e.currentTarget; b.disabled = true;
  try {
    await download(makePoster(), `qr-tree-${state.season}.png`);
    toast('海报已保存。右下角的码可以直接扫。');
  } finally { b.disabled = false; }
});

// ---------- 分享 ----------
function shareUrl() {
  const bytes = new TextEncoder().encode(state.text);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  const c = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${pageUrl}#c=${c}&s=${state.season}`;
}
$('btnShare').addEventListener('click', async () => {
  const url = shareUrl();
  if (navigator.share) {
    try { await navigator.share({ title: '码上开花', text: '我的二维码长成了一棵树', url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('链接已复制。朋友打开就能看到这棵树。');
  } catch (e) {
    prompt('复制这个链接分享：', url);
  }
});

// ---------- 提示条 ----------
let toastTimer = 0;
function toast(msg, ms = 3600) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

// ---------- 画面交互：轻点切换，拖动旋转 ----------
let down = null;
canvas.addEventListener('pointerdown', (e) => {
  down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
  canvas.setPointerCapture(e.pointerId);
  grove.dragging = true;
});
canvas.addEventListener('pointermove', (e) => {
  if (!down) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y;
  down.moved += Math.abs(dx) + Math.abs(dy);
  down.x = e.clientX; down.y = e.clientY;
  grove.drag(dx, dy);
});
canvas.addEventListener('pointerup', () => {
  if (down && down.moved < 8 && performance.now() - down.t < 500) {
    setMode(state.mode === 'flat' ? 'tree' : 'flat');
  }
  down = null; grove.dragging = false;
});
canvas.addEventListener('pointercancel', () => { down = null; grove.dragging = false; });
window.addEventListener('keydown', (e) => {
  if (e.target === input) return;
  if (e.code === 'Space') { e.preventDefault(); setMode(state.mode === 'flat' ? 'tree' : 'flat'); }
});

// ---------- 循环 ----------
let skyTimer = 0, skySize = innerWidth + 'x' + innerHeight;
function onResize() {
  grove.resize();
  measureDock();
  clearTimeout(skyTimer);
  skyTimer = setTimeout(() => {
    const sz = innerWidth + 'x' + innerHeight;
    if (sz !== skySize) { skySize = sz; skyLayer.paint(); }
  }, 300);
}
// 天空跟着“码→树”一起淡入
const skyLayer = new SkyLayer($('sky'), $('glare'));
function syncSky() {
  const m = grove.m || 0;
  const o = m * m * (3 - 2 * m);
  skyLayer.setOpacity(o);
  const sky = SEASONS[state.season].sky;
  document.body.classList.toggle('sky', o > 0.5);
  document.body.classList.toggle('night', o > 0.5 && sky && sky.ink === 'light');
  document.body.classList.toggle('night-hint', o > 0.5 && sky && (sky.hintInk || sky.ink) === 'light');
}
window.addEventListener('resize', onResize);
if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);

let last = performance.now();
let paused = false;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!paused) { grove.update(dt); grove.render(); syncSky(); }
  requestAnimationFrame(frame);
}

// 测试用：直接快进
window.__debug = {
  pause(v = true) { paused = v; },
  advance(sec, step = 1 / 30) { for (let t = 0; t < sec; t += step) grove.update(step); grove.render(); syncSky(); },
  setMode, setSeason, applyText: (t) => { input.value = t; return applyText(t); },
  codeDataURL: (size = 900) => codeCanvas(size).toDataURL('image/png'),
  posterDataURL: () => makePoster().toDataURL('image/png'),
  state, grove,
};

paintSeasonUI();
measureDock();
skyLayer.set(SEASONS[state.season]);
grove.build(matrix, SEASONS[state.season], seed());
grove.pop = 0;
setMode(state.mode);
requestAnimationFrame((t) => { last = t; frame(t); });
window.__booted = true;
