// 二维码数据生成、2D 码图绘制、从图片识别二维码
import qrcode from './vendor/qrcode-gen.js?v=1797906407';

const enc = new TextEncoder();
qrcode.stringToBytes = (s) => Array.from(enc.encode(s));

export const MAX_BYTES = 1200;

export function byteLength(text) {
  return enc.encode(text).length;
}

// 返回 { n, dark(r,c) -> bool, finder(r,c) -> bool }
export function makeMatrix(text) {
  const level = byteLength(text) > 600 ? 'L' : 'M';
  const qr = qrcode(0, level);
  qr.addData(text, 'Byte');
  qr.make();
  const n = qr.getModuleCount();
  const bits = new Uint8Array(n * n);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) bits[r * n + c] = qr.isDark(r, c) ? 1 : 0;
  const inFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  return { n, bits, dark: (r, c) => bits[r * n + c] === 1, finder: inFinder };
}

// 简单的可复现随机数
export function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}
export function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 画码：相连的格子连成一整片，外角磨圆；颜色从左上到右下慢慢变深。
// 深色块都足够深、四周留 4 格白边，保证能扫。
export function drawCode(matrix, season, size = 1200, opts = {}) {
  const { n, dark } = matrix;
  const quiet = 4, total = n + quiet * 2;
  const cell = Math.max(2, Math.floor(size / total));
  const px = cell * total;
  const cv = opts.canvas || document.createElement('canvas');
  cv.width = cv.height = px;
  const g = cv.getContext('2d');
  g.fillStyle = season.paper;
  g.fillRect(0, 0, px, px);
  const on = (r, c) => r >= 0 && c >= 0 && r < n && c < n && dark(r, c);
  const eye = (r, c) => matrix.finder(r, c);
  const grad = g.createLinearGradient(0, 0, px, px);
  grad.addColorStop(0, season.code[0]); grad.addColorStop(1, season.code[1]);
  const R = cell * 0.36, r2 = cell * 0.30;
  const trace = (want) => {
    g.beginPath();
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (eye(r, c) || !!dark(r, c) !== want) continue;
      const x = (c + quiet) * cell, y = (r + quiet) * cell;
      const u = on(r - 1, c), d = on(r + 1, c), l = on(r, c - 1), t = on(r, c + 1);
      if (want) {
        const a = !u && !l ? R : 0, b = !u && !t ? R : 0, e = !d && !t ? R : 0, f = !d && !l ? R : 0;
        const o = 0.35; // 相邻的格子叠一点点，不留缝
        g.moveTo(x + a, y - (u ? o : 0)); g.lineTo(x + cell - b, y - (u ? o : 0)); if (b) g.quadraticCurveTo(x + cell, y, x + cell, y + b); g.lineTo(x + cell + (t ? o : 0), y + cell - e); if (e) g.quadraticCurveTo(x + cell, y + cell, x + cell - e, y + cell);
        g.lineTo(x + f, y + cell + (d ? o : 0)); if (f) g.quadraticCurveTo(x, y + cell, x, y + cell - f); g.lineTo(x - (l ? o : 0), y + a); if (a) g.quadraticCurveTo(x, y, x + a, y); g.closePath();
      } else {
        // 凹进去的角也补圆，连起来才顺
        const k = (cx, cy, sx, sy) => { g.moveTo(cx, cy); g.lineTo(cx + sx * r2, cy); g.quadraticCurveTo(cx, cy, cx, cy + sy * r2); g.closePath(); };
        const ok = (rr, cc) => on(rr, cc) && !eye(rr, cc);
        if (u && l && ok(r - 1, c) && ok(r, c - 1) && on(r - 1, c - 1)) k(x, y, 1, 1);
        if (u && t && ok(r - 1, c) && ok(r, c + 1) && on(r - 1, c + 1)) k(x + cell, y, -1, 1);
        if (d && l && ok(r + 1, c) && ok(r, c - 1) && on(r + 1, c - 1)) k(x, y + cell, 1, -1);
        if (d && t && ok(r + 1, c) && ok(r, c + 1) && on(r + 1, c + 1)) k(x + cell, y + cell, -1, -1);
      }
    }
  };
  g.fillStyle = grad;
  if (cell >= 5 && n < 78) { trace(true); g.fill(); trace(false); g.fill(); } else {
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (dark(r, c) && !eye(r, c)) g.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
  }
  // 三个定位角
  const rr = (x, y, w, q) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, w, q) : g.rect(x, y, w, w); g.fill(); };
  for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
    const x = (c + quiet) * cell, y = (r + quiet) * cell;
    g.fillStyle = season.finder; rr(x, y, 7 * cell, 1.55 * cell);
    g.fillStyle = season.paper; rr(x + cell, y + cell, 5 * cell, 0.85 * cell);
    g.fillStyle = season.finder; rr(x + 2 * cell, y + 2 * cell, 3 * cell, 0.75 * cell);
  }
  return cv;
}

// 从图片里找二维码：多种尺寸都试一遍，也试反色
export async function decodeImageFile(file) {
  if (!window.jsQR) await loadScript(new URL('./vendor/jsQR.js?v=1797906407', import.meta.url).href); // 用到照片识别时才下载
  const bmp = await loadImage(file);
  const tries = [1400, 1000, 700, 480];
  const w0 = bmp.width, h0 = bmp.height;
  let lastW = -1;
  for (const max of tries) {
    const s = Math.min(1, max / Math.max(w0, h0));
    if (Math.round(w0 * s) === lastW) continue;
    lastW = Math.round(w0 * s);
    const w = Math.max(1, Math.round(w0 * s)), h = Math.max(1, Math.round(h0 * s));
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const g = cv.getContext('2d', { willReadFrequently: true });
    g.drawImage(bmp, 0, 0, w, h);
    const data = g.getImageData(0, 0, w, h);
    const res = window.jsQR(data.data, w, h, { inversionAttempts: 'attemptBoth' });
    if (res && res.data) return res.data;
  }
  return null;
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('图片打不开')); };
    img.src = url;
  });
}

function loadScript(src) {
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('识别工具没下载成功')); document.head.appendChild(s); });
}
