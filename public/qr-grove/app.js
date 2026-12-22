import { World } from './world.js?v=1797906407';
import { GLYPH } from './glyphs.js?v=1797906407';
import { makeMatrix, drawCode, decodeImageFile, byteLength, hashString, MAX_BYTES } from './qr.js?v=1797906407';
import { SEASONS, ORDER, seasonByDate } from './seasons.js?v=1797906407';

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
// 不在正式网址上打开时（比如预览），码和分享链接也指向正式网址
const pageUrl = location.hostname.endsWith('github.io') ? location.origin + location.pathname.replace(/index\.html$/, '') : 'https://lloydgarmadonxxxxxx.github.io/Claude-Code/qr-grove/';
let canvas = $('stage');
const input = $('content');

// ---------- 状态 ----------
const state = { text: pageUrl, season: seasonByDate(), mode: 'flat' };
(function readHash() {
  // 分享出来的链接：#c=内容&s=季节（跟旧版一样，老链接照样能开）
  const h = new URLSearchParams(location.hash.slice(1)); const c = h.get('c');
  if (c) {
    try {
      const b = atob(c.replace(/-/g, '+').replace(/_/g, '/'));
      state.text = new TextDecoder().decode(Uint8Array.from(b, (ch) => ch.charCodeAt(0)));
      state.mode = 'tree'; state.shared = true; root.classList.add('shared');
    } catch (e) { root.classList.remove('shared'); }
  }
  const s = h.get('s'); if (s && SEASONS[s]) state.season = s;
})();

// ---------- 像素字 ----------
const glyph = (c) => `<svg class="g" viewBox="0 0 16 16" aria-hidden="true"><path d="${GLYPH[c]}"/></svg>`;
$('word').innerHTML = [...'码上开花'].map(glyph).join('');
$('btnFlat').innerHTML = glyph('码'); $('btnTree').innerHTML = glyph('树');

// 浏览器不支持 3D 时退回到平面码，生成、识别、保存照样能用
class Flat2D {
  constructor(cv) { this.canvas = cv; this.ctx = cv.getContext('2d'); this.is2D = true; this.pad = { top: 70, bottom: 170, left: 0, right: 0 }; this.T = 0; this.r = null; }
  build(m, season) { this.img = drawCode(m, season, 900); this.dirty = true; }
  change(m, season) { this.build(m, season); }
  setMode() {} drag() {} warm() {} update() {} setLite() {}
  resize() { const d = Math.min(2, devicePixelRatio || 1); this.d = d; this.canvas.width = innerWidth * d; this.canvas.height = innerHeight * d; this.dirty = true; }
  render() { if (!this.img) return; const g = this.ctx, p = this.pad; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); const ah = innerHeight - p.top - p.bottom, s = Math.min(innerWidth * 0.92, ah * 0.94, 620), x = (innerWidth - s) / 2, y = p.top + (ah - s) / 2; g.save(); g.beginPath(); g.roundRect(x, y, s, s, s * 0.055); g.clip(); g.drawImage(this.img, x, y, s, s); g.restore(); }
  snapshot(w, h, pad) { const o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d'); const sky = SEASONS[state.season].sky; const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, sky[0]); l.addColorStop(1, sky[2]); g.fillStyle = l; g.fillRect(0, 0, w, h); const ah = h - pad.top - pad.bottom, s = Math.min(w * 0.8, ah * 0.9); g.drawImage(this.img, (w - s) / 2, pad.top + (ah - s) / 2, s, s); return o; }
}
let matrix = makeMatrix(state.text);
const seedOf = (k = state.season) => hashString(state.text + '|' + k);
let world;
function goFlat() {
  const fresh = canvas.cloneNode(false); canvas.replaceWith(fresh); canvas = fresh; world = new Flat2D(fresh); world.resize(); state.mode = 'flat';
  if (!state.shared) setTimeout(() => toast('这个浏览器打不开 3D 画面，先显示平面二维码。生成、识别和保存都能用。', 6000), 400);
}
try { world = new World(canvas); world.start(matrix, SEASONS[state.season], seedOf()); world.skyDirty = true; world.render(); if (world.bad) goFlat(); else world.onBad = () => { goFlat(); world.build(matrix, SEASONS[state.season]); listen(); setMode('flat'); measure(); }; } catch (e) { console.warn(e); goFlat(); }
world.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const warm = () => world.warm(matrix, ORDER.filter((k) => k !== state.season).map((k) => SEASONS[k]), (s) => seedOf(s.key));

// ---------- 画面要避开的地方 ----------
function measure() {
  const el = [$('sheetEdit'), $('sheetOut')].find((s) => !s.hidden) || $('bar'); const h = window.innerHeight; const b = h - (el.offsetTop || h - 150); root.style.setProperty('--bar-h', `${$('bar').offsetHeight + 14}px`);
  const small = h < 560; pad.to = { top: small ? 14 : 78, bottom: Math.min(b + (small ? 8 : 18), h - 120), left: 0, right: 0 }; if (!pad.set) { Object.assign(world.pad, pad.to); pad.set = true; }
}
const pad = { to: null, set: false };
function easePad(dt) { if (!pad.to) return; world.padStill = pad.to.top === world.pad.top && pad.to.bottom === world.pad.bottom; const k = 1 - Math.pow(0.0008, dt); for (const s of ['top', 'bottom']) { const d = pad.to[s] - world.pad[s]; world.pad[s] = Math.abs(d) < 0.3 ? pad.to[s] : world.pad[s] + d * k; } }

// ---------- 季节 ----------
const chips = $('seasons');
for (const k of ORDER) { const b = document.createElement('button'); b.setAttribute('role', 'radio'); b.setAttribute('aria-label', SEASONS[k].zh); b.dataset.key = k; b.innerHTML = glyph(SEASONS[k].zh); b.addEventListener('click', () => setSeason(k)); chips.appendChild(b); }
const dot = document.createElement('span'); dot.className = 'dot'; dot.setAttribute('aria-hidden', 'true'); chips.appendChild(dot);
function paintSeason() {
  root.dataset.season = state.season; let on; for (const b of chips.querySelectorAll('button')) { const y = b.dataset.key === state.season; b.setAttribute('aria-checked', y); if (y) on = b; }
  dot.style.translate = `${on.offsetLeft + on.offsetWidth / 2 - 3}px 0`; document.querySelector('meta[name=theme-color]').content = SEASONS[state.season].sky[state.season === 'winter' ? 1 : 0];
}
function setSeason(k) { if (k === state.season) return; state.season = k; paintSeason(); world.change(matrix, SEASONS[k], seedOf()); warm(); }

// ---------- 码 / 树 ----------
let taught = {};
function setMode(mode) {
  state.mode = mode; world.setMode(mode); $('switch').classList.toggle('tree', mode === 'tree'); $('btnFlat').setAttribute('aria-checked', mode === 'flat'); $('btnTree').setAttribute('aria-checked', mode === 'tree'); teach(mode);
}
let hintT = 0;
function teach(mode) {
  const h = $('hint'); clearTimeout(hintT); h.classList.remove('show'); if (world.is2D || taught[mode]) return;
  hintT = setTimeout(() => { h.textContent = mode === 'tree' ? '拖动可以转着看' : '轻点画面，码会长成一棵树'; h.classList.add('show'); hintT = setTimeout(() => { h.classList.remove('show'); taught[mode] = true; }, 4200); }, mode === 'tree' ? 3400 : 900);
}
const toggle = () => setMode(state.mode === 'flat' ? 'tree' : 'flat');
$('btnFlat').addEventListener('click', () => setMode('flat')); $('btnTree').addEventListener('click', () => setMode('tree'));

// ---------- 面板 ----------
let opened = null;
function open(el) { opened = el; el.hidden = false; root.classList.add('open'); measure(); }
function close() { if (!opened) return; const back = opened === $('sheetEdit') ? $('btnEdit') : $('btnOut'); opened.hidden = true; opened = null; root.classList.remove('open'); measure(); if (document.activeElement === document.body || document.activeElement === input) { input.blur(); if (matchMedia('(hover: hover)').matches) back.focus({ preventScroll: true }); } }
$('btnEdit').addEventListener('click', () => { input.value = state.text; count(); open($('sheetEdit')); setMode('flat'); input.focus(); input.select(); });
$('btnOut').addEventListener('click', () => { open($('sheetOut')); setTimeout(previews, 60); });
$('btnGrow').addEventListener('click', () => { clearTimeout(typing); if (applyText(input.value)) { close(); setMode('tree'); } });

// ---------- 内容 ----------
function count(msg) {
  const n = byteLength(input.value.trim()), c = $('count'); c.classList.toggle('over', n > MAX_BYTES || !!msg);
  c.textContent = msg || (n > MAX_BYTES ? `太长了，要删掉约 ${n - MAX_BYTES} 字节。长内容可以换成一个链接。` : n > 260 ? `已用 ${n} / ${MAX_BYTES} 字节。内容越多格子越密，越难扫。` : `已用 ${n} / ${MAX_BYTES} 字节，一个汉字占 3 字节。`);
}
function paintText() { $('preview').textContent = state.text.replace(/^https?:\/\//, '').replace(/\s+/g, ' '); }
function applyText(text) {
  text = text.trim(); if (!text) { count('先写点什么，或者贴一个链接。'); return false; } if (byteLength(text) > MAX_BYTES) { count(); return false; } if (text === state.text) return true;
  state.text = text; matrix = makeMatrix(text); paintText(); world.change(matrix, SEASONS[state.season], seedOf()); warm(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* 预览里不让改地址 */ }; return true;
}
let typing = 0;
input.addEventListener('input', () => { count(); clearTimeout(typing); typing = setTimeout(() => { if (input.value.trim()) applyText(input.value); }, 420); });
input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('btnGrow').click(); } });

$('btnPhoto').addEventListener('click', () => $('filePhoto').click()); $('btnFile').addEventListener('click', () => $('fileAny').click());
async function handlePhoto(file) {
  toast('正在找照片里的二维码…', 9000);
  try {
    const text = await decodeImageFile(file); if (!text) { toast('没找到二维码。换一张清楚点、码完整露出来的照片试试。'); return; }
    input.value = text; count(); if (applyText(text)) { toast(`认出来了：${text.length > 40 ? text.slice(0, 38) + '…' : text}`); close(); setMode('flat'); } else { open($('sheetEdit')); toast('认出来了，但内容太长，先删短一点。'); }
  } catch (e) { toast('这张图片打不开，换一张试试。'); }
}
async function handleFile(file) {
  if (file.type.startsWith('image/')) return handlePhoto(file);
  if (file.size > MAX_BYTES * 4) { toast(`这个文件有 ${(file.size / 1024).toFixed(1)} KB，码里装不下。可以先传到网盘，再把链接贴进来。`); return; }
  const text = (await file.text()).trim(); if (!text || /\u0000/.test(text)) { toast('这个文件不是文字，码里装不下。'); return; }
  input.value = text; count(); if (applyText(text)) { toast(`已经把「${file.name}」里的字做成码了`); close(); setMode('flat'); } else open($('sheetEdit'));
}
$('filePhoto').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) handlePhoto(f); });
$('fileAny').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) handleFile(f); });
if (!state.shared) {
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); });
  window.addEventListener('paste', (e) => { const it = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/')); if (it) { e.preventDefault(); handlePhoto(it.getAsFile()); } });
}

// ---------- 保存 ----------
const codeCanvas = (size = 1200) => drawCode(matrix, SEASONS[state.season], size);
function pixelText(g, text, x, y, px, color) { g.fillStyle = color; for (const c of text) { g.save(); g.translate(x, y); g.scale(px, px); g.fill(new Path2D(GLYPH[c])); g.restore(); x += 17 * px; } return x; }
function makePoster() {
  const W = 1080, H = 1440, L = 300, s = SEASONS[state.season]; const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d');
  g.drawImage(world.snapshot(W, H - L, { top: 50, bottom: 40, left: 0, right: 0 }), 0, 0);
  g.fillStyle = s.paper; g.fillRect(0, H - L, W, L); const code = codeCanvas(1200); g.imageSmoothingQuality = 'high'; g.drawImage(code, W - 296, H - L + 6, 288, 288);
  pixelText(g, '码上开花', 56, H - L + 52, 5, s.code[1]); g.fillStyle = s.code[1]; g.font = '500 28px "Iowan Old Style", Palatino, "Noto Serif", Georgia, serif'; g.fillText('by Kɪɴɢ', 60, H - L + 178);
  g.font = '26px "PingFang SC","Noto Sans CJK SC","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif'; g.globalAlpha = 0.82; wrap(g, state.text.replace(/^https?:\/\//, ''), 60, H - L + 226, W - 296 - 60 - 40, 36, 2); g.globalAlpha = 1; return out;
}
function wrap(g, text, x, y, maxW, lh, max) { let line = '', n = 0; for (const ch of text.replace(/\s+/g, ' ')) { if (g.measureText(line + ch).width > maxW) { if (++n >= max) { g.fillText(line.slice(0, -1) + '…', x, y); return; } g.fillText(line, x, y); y += lh; line = ch; } else line += ch; } g.fillText(line, x, y); }
let poster = null, posterKey = '';
const outKey = () => state.text + '|' + state.season + '|' + (world.yaw || 0).toFixed(2);
function getPoster() { if (posterKey !== outKey() || !poster) { poster = makePoster(); posterKey = outKey(); } return poster; }
function previews() { if (opened !== $('sheetOut')) return; const c = codeCanvas(384), a = $('picCode'); a.width = a.height = c.width; a.getContext('2d').drawImage(c, 0, 0); if (world.pending || world.compiling) { setTimeout(previews, 250); return; } const p = getPoster(), b = $('picPoster'); b.width = 360; b.height = 480; const g = b.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(p, 0, 0, 360, 480); }
function download(cv, name) {
  return new Promise((resolve) => cv.toBlob(async (blob) => {
    const file = new File([blob], name, { type: 'image/png' });
    if (/Android|iPhone|iPad/i.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: '码上开花' }); resolve(true); return; } catch (e) { if (e.name === 'AbortError') { resolve(false); return; } } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); resolve(true);
  }, 'image/png'));
}
$('btnSaveCode').addEventListener('click', async () => { if (await download(codeCanvas(1200), `qr-${state.season}.png`)) toast('码图存好了。四周的白边别裁掉，扫起来更稳。'); });
$('btnSavePoster').addEventListener('click', async () => { if (world.pending || world.compiling) { toast('树还在长，等一两秒再存。'); return; } if (await download(getPoster(), `qr-tree-${state.season}.png`)) toast('海报存好了，右下角的码可以直接扫。'); });

// ---------- 分享 ----------
function shareUrl() { let bin = ''; new TextEncoder().encode(state.text).forEach((b) => (bin += String.fromCharCode(b))); return `${pageUrl}#c=${btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}&s=${state.season}`; }
$('btnShare').addEventListener('click', async () => {
  const url = shareUrl(); if (navigator.share) { try { await navigator.share({ title: '码上开花', text: '我的二维码长成了一棵树', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); toast('链接复制好了，发给朋友就能看到这棵树。'); } catch (e) { prompt('复制这个链接：', url); }
});

let toastT = 0;
function toast(msg, ms = 3600) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }

// ---------- 轻点切换，拖动旋转 ----------
let down = null;
const up = (tap) => (e) => { if (!down || e.pointerId !== down.id) return; const d = down; down = null; world.dragging = false; if (tap && d.moved < 9 && e.timeStamp - d.t < 700) { if (opened) close(); else toggle(); } };
function listen() {
  canvas.addEventListener('pointerdown', (e) => { if (down) return; down = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, moved: 0 }; try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* 有的浏览器不给 */ } world.dragging = true; });
  canvas.addEventListener('pointermove', (e) => { if (!down || e.pointerId !== down.id) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; down.moved += Math.abs(dx) + Math.abs(dy); down.x = e.clientX; down.y = e.clientY; world.drag(dx, dy); });
  canvas.addEventListener('pointerup', up(true)); canvas.addEventListener('pointercancel', up(false));
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); setTimeout(() => location.reload(), 300); });
}
listen();
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); return; } if (e.code === 'Space' && !opened && (e.target === document.body || e.target === canvas)) { e.preventDefault(); toggle(); } });

// ---------- 循环 ----------
let rz = 0; function onResize() { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { world.resize(); measure(); paintSeason(); }); }
window.addEventListener('resize', onResize);
let last = 0, paused = false, slow = 0, seen = 0, tier = 0;
function pace(raw) {
  // 掉帧时一档一档降：先降清晰度，再少画叶子和草
  if (raw > 0.25 || document.hidden || world.is2D || tier >= 3) return; seen++; slow += raw; if (seen < 50) return; const avg = slow / seen; seen = slow = 0; if (avg < 0.0225) return; setTier(tier + 1); try { localStorage.setItem('qrgrove-tier', tier); } catch (e) { /* 存不了就算了 */ }
}
function setTier(t) { tier = t; world.q = [1, 0.8, 0.8, 0.62][t]; if ((t >= 2) !== world.lite) world.setLite(t >= 2); else world.resize(); }
function frame(now) { const raw = (now - last) / 1000; last = now; if (!paused) { const dt = Math.min(0.05, raw); easePad(dt); world.update(dt); world.render(); pace(raw); } requestAnimationFrame(frame); }

paintText(); measure(); paintSeason(); world.resize(); if (world.is2D) world.build(matrix, SEASONS[state.season]); setMode(state.mode); warm();
try { const t = +localStorage.getItem('qrgrove-tier'); if (t > 0 && t < 4 && !world.is2D) setTier(t - 1); } catch (e) { /* 没有就从最好的画质开始 */ }
document.addEventListener('visibilitychange', () => { last = performance.now(); seen = slow = 0; });
requestAnimationFrame((t) => { last = t; root.classList.add('ready'); frame(t); });
window.__booted = true;
// 测试用
window.__debug = { world, w: world, state, setMode, setSeason, applyText, pause(v = true) { paused = v; }, advance(sec, d = 1 / 30) { for (let t = 0; t < sec; t += d) { easePad(d); world.update(d); } world.skyDirty = true; world.render(); }, codeURL: (n = 900) => codeCanvas(n).toDataURL(), posterURL: () => makePoster().toDataURL('image/png'), shareUrl, tier: () => tier };
