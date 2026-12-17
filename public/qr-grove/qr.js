// 二维码数据生成、2D 码图绘制、从图片识别二维码
import qrcode from './vendor/qrcode-gen.js?v=1797539039';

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

function shade(hex, k) {
  const v = parseInt(hex.slice(1), 16);
  const f = (x) => Math.max(0, Math.min(255, Math.round(x * k)));
  return `rgb(${f(v >> 16)},${f((v >> 8) & 255)},${f(v & 255)})`;
}

// 把码画成像素方块风格的 2D 图（保证能扫：深色块足够深，四周留 4 格白边）
export function drawCode(matrix, palette, size = 1200, opts = {}) {
  const { n, dark, finder } = matrix;
  const finderPal = opts.finder || palette;
  const quiet = opts.quiet ?? 4;
  const total = n + quiet * 2;
  const cell = Math.floor(size / total);
  const px = cell * total;
  const cv = opts.canvas || document.createElement('canvas');
  cv.width = cv.height = px;
  const g = cv.getContext('2d');
  g.fillStyle = opts.bg || '#fbf8f1';
  g.fillRect(0, 0, px, px);
  const rand = rng(opts.seed ?? 7);
  const half = cell / 2;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!dark(r, c)) continue;
      const x0 = (c + quiet) * cell;
      const y0 = (r + quiet) * cell;
      for (let sy = 0; sy < 2; sy++) {
        for (let sx = 0; sx < 2; sx++) {
          const pal = finder(r, c) ? finderPal : palette;
          const col = pal[(rand() * pal.length) | 0];
          const x = x0 + sx * half, y = y0 + sy * half;
          g.fillStyle = col;
          g.fillRect(x, y, Math.ceil(half), Math.ceil(half));
          if (cell >= 8) {
            const b = Math.max(1, Math.round(half * 0.14));
            g.fillStyle = shade(col, 1.04);
            g.fillRect(x, y, Math.ceil(half), b);
            g.fillStyle = shade(col, 0.95);
            g.fillRect(x, y + half - b, Math.ceil(half), b);
          }
        }
      }
    }
  }
  return cv;
}

// 从图片里找二维码：多种尺寸都试一遍，也试反色
export async function decodeImageFile(file) {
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
