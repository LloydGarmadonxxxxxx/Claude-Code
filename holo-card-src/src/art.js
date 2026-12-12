// 卡框、卡背的程序化贴图（高度/刻槽/烫金/符文四个通道），窗口形状，示例画面。
import { CW, CH } from './shaders.js';

export const TW = 1024, TH = 1430;              // 卡框贴图尺寸（与卡片同比例）
export const WIN = { u0: .072, u1: .928, v0: .262, v1: .888 };  // 画面窗口范围（卡面 uv）
export const NAME = { v0: .9, v1: .972 };
export const INFO = { v0: .035, v1: .243 };

// ---------- 窗口形状（uv 点列） ----------
export function windowPoints(style) {
  const { u0, u1, v0, v1 } = WIN;
  const pts = [];
  const arc = (cx, cy, rx, ry, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } };
  if (style === 'classic') {
    const archH = .085, r = .018;
    arc(u0 + r, v0 + r, r, r * CW / CH * 1.4, Math.PI, Math.PI * 1.5, 6);
    arc(u1 - r, v0 + r, r, r * CW / CH * 1.4, Math.PI * 1.5, Math.PI * 2, 6);
    // 右侧直边到拱顶起点，再沿椭圆拱到左侧
    const cx = .5, cy = v1 - archH, rx = (u1 - u0) / 2;
    arc(cx, cy, rx, archH, 0, Math.PI, 48);
  } else if (style === 'scifi') {
    const c1 = .06, c2 = .022, k = CW / CH;
    pts.push([u0 + c2, v0], [u1 - c1, v0], [u1, v0 + c1 * k * 1.4], [u1, v1 - c2 * k * 1.4], [u1 - c2, v1],
      [.62, v1], [.59, v1 - .012], [.41, v1 - .012], [.38, v1],
      [u0 + c1, v1], [u0, v1 - c1 * k * 1.4], [u0, v0 + c2 * k * 1.4]);
  } else {
    const r = .03, ry = r * CW / CH;
    arc(u1 - r, v0 + ry, r, ry, -Math.PI / 2, 0, 8);
    arc(u1 - r, v1 - ry, r, ry, 0, Math.PI / 2, 8);
    arc(u0 + r, v1 - ry, r, ry, Math.PI / 2, Math.PI, 8);
    arc(u0 + r, v0 + ry, r, ry, Math.PI, Math.PI * 1.5, 8);
  }
  return pts;
}

const X = u => u * TW, Y = v => (1 - v) * TH;
function pathPts(ctx, pts) { ctx.beginPath(); pts.forEach(([u, v], i) => i ? ctx.lineTo(X(u), Y(v)) : ctx.moveTo(X(u), Y(v))); ctx.closePath(); }
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function mk(w = TW, h = TH) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// 窗口遮罩：R=窗口内，G=到边缘的柔和距离（用于内侧阴影、霜冻）
export function windowMask(style) {
  const W = 512, H = Math.round(512 * TH / TW);
  const c = mk(W, H), g = c.getContext('2d');
  const pts = windowPoints(style);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#fff'; g.beginPath(); pts.forEach(([u, v], i) => i ? g.lineTo(u * W, (1 - v) * H) : g.moveTo(u * W, (1 - v) * H)); g.closePath(); g.fill();
  const hard = g.getImageData(0, 0, W, H).data;
  const c2 = mk(W, H), g2 = c2.getContext('2d');
  g2.fillStyle = '#000'; g2.fillRect(0, 0, W, H);
  g2.filter = 'blur(14px)'; g2.drawImage(c, 0, 0); g2.filter = 'none';
  // 只保留窗口内部的模糊值并重新拉伸，得到"离边缘越远越亮"
  const soft = g2.getImageData(0, 0, W, H).data;
  const out = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, o = ((H - 1 - y) * W + x) * 4;
    const inside = hard[i];
    out[o] = inside; out[o + 1] = inside ? Math.min(255, Math.max(0, (soft[i] - 128) * 2)) : 0; out[o + 2] = 0; out[o + 3] = 255;
  }
  return { data: out, w: W, h: H };
}

// ---------- 小图标 ----------
function drawElementIcon(g, el, cx, cy, s) {
  g.save(); g.translate(cx, cy); g.scale(s, s); g.beginPath();
  if (el === 'fire') { g.moveTo(0, -1); g.bezierCurveTo(.55, -.4, .75, .1, .5, .55); g.bezierCurveTo(.3, .95, -.3, .95, -.5, .55); g.bezierCurveTo(-.75, .1, -.4, -.2, -.15, -.35); g.bezierCurveTo(-.1, -.1, .05, 0, .1, -.1); g.bezierCurveTo(.15, -.4, 0, -.7, 0, -1); }
  else if (el === 'water') { g.moveTo(0, -1); g.bezierCurveTo(.4, -.4, .7, 0, .7, .3); g.arc(0, .3, .7, 0, Math.PI); g.bezierCurveTo(-.7, 0, -.4, -.4, 0, -1); }
  else if (el === 'thunder') { g.moveTo(.25, -1); g.lineTo(-.45, .1); g.lineTo(-.02, .1); g.lineTo(-.25, 1); g.lineTo(.5, -.2); g.lineTo(.05, -.2); g.closePath(); }
  else if (el === 'ice') { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.moveTo(0, 0); g.lineTo(Math.cos(a), Math.sin(a)); const bx = Math.cos(a) * .55, by = Math.sin(a) * .55; g.moveTo(bx, by); g.lineTo(bx + Math.cos(a + .7) * .3, by + Math.sin(a + .7) * .3); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a - .7) * .3, by + Math.sin(a - .7) * .3); } g.restore(); return 'stroke'; }
  else { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .42 : 1; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); }
  g.restore(); return 'fill';
}
function star(g, cx, cy, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fill(); }

// 符文：用笔画拼出的古代符号
function rune(g, x, y, s, seed) {
  const r = mulberry(seed * 977 + 13);
  g.beginPath(); g.moveTo(x, y - s); g.lineTo(x, y + s);
  const n = 1 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const yy = y - s + r() * s * 1.4, dir = r() < .5 ? -1 : 1, kind = r();
    if (kind < .4) { g.moveTo(x, yy); g.lineTo(x + dir * s * .6, yy + s * .45); }
    else if (kind < .7) { g.moveTo(x, yy); g.lineTo(x + dir * s * .55, yy - s * .35); g.lineTo(x, yy - s * .7); }
    else { g.moveTo(x - s * .45, yy); g.lineTo(x + s * .45, yy + s * .4); }
  }
  g.stroke();
}
export function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function spiral(g, cx, cy, r, turns, dir, a0 = 0) {
  g.beginPath();
  const n = 60 * turns;
  for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + dir * t * turns * Math.PI * 2, rr = r * (1 - t * .85); const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.stroke();
}

function wrapText(g, text, maxW) {
  const lines = []; let line = '';
  for (const ch of text) { if (g.measureText(line + ch).width > maxW && line) { lines.push(line); line = ch; } else line += ch; }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

// ---------- 卡框 ----------
export function frameTexture(cfg) {
  const { style, name, desc, atk, def, serial, rarity, element } = cfg;
  const H = mk(), G = mk(), B = mk(), A = mk();
  const h = H.getContext('2d'), gr = G.getContext('2d'), fo = B.getContext('2d'), ru = A.getContext('2d');
  [gr, fo, ru].forEach(c => { c.fillStyle = '#000'; c.fillRect(0, 0, TW, TH); c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round'; });
  const v = n => Math.round(n * 255), gray = n => `rgb(${v(n)},${v(n)},${v(n)})`;
  h.fillStyle = gray(.5); h.fillRect(0, 0, TW, TH);
  h.lineJoin = 'round'; h.lineCap = 'round';
  const win = windowPoints(style);
  const R = 34;

  // 外缘：抬起的边条 + 内侧刻槽
  for (let i = 0; i < 6; i++) { h.strokeStyle = gray(.62 + i * .05); h.lineWidth = 22 - i * 3.2; rrect(h, 12, 12, TW - 24, TH - 24, R); h.stroke(); }
  gr.lineWidth = 4; rrect(gr, 38, 38, TW - 76, TH - 76, R - 12); gr.stroke();

  // 名字条
  const ny0 = Y(NAME.v1), ny1 = Y(NAME.v0), nx0 = X(.06), nx1 = X(.94);
  h.fillStyle = gray(.68); rrect(h, nx0, ny0, nx1 - nx0, ny1 - ny0, 18); h.fill();
  h.strokeStyle = gray(.85); h.lineWidth = 6; h.stroke();
  // 信息框（下沉）
  const iy0 = Y(INFO.v1), iy1 = Y(INFO.v0), ix0 = X(.07), ix1 = X(.93);
  h.fillStyle = gray(.36); rrect(h, ix0, iy0, ix1 - ix0, iy1 - iy0, 20); h.fill();
  h.strokeStyle = gray(.82); h.lineWidth = 8; h.stroke();
  gr.lineWidth = 3; rrect(gr, ix0 + 14, iy0 + 14, ix1 - ix0 - 28, iy1 - iy0 - 28, 12); gr.stroke();

  // 窗口边：凸起的镶边
  for (let i = 0; i < 5; i++) { h.strokeStyle = gray(.66 + i * .07); h.lineWidth = 34 - i * 6; pathPts(h, win); h.stroke(); }
  gr.lineWidth = 3.5; pathPts(gr, win); gr.save(); gr.lineWidth = 30; gr.globalCompositeOperation = 'source-over'; gr.restore();
  // 烫金细线（SR 以上）
  if (rarity === 'SR' || rarity === 'SSR') { fo.lineWidth = 5; pathPts(fo, win); fo.stroke(); }

  // 风格装饰
  if (style === 'classic') {
    const corners = [[90, 95, 1], [TW - 90, 95, -1], [90, TH - 95, -1], [TW - 90, TH - 95, 1]];
    gr.lineWidth = 6; h.strokeStyle = gray(.8); h.lineWidth = 12;
    corners.forEach(([cx, cy, d]) => {
      spiral(h, cx, cy, 34, 1.6, d, 0); spiral(gr, cx, cy, 34, 1.6, d, 0);
      spiral(gr, cx + (cx < TW / 2 ? 56 : -56), cy, 18, 1.2, -d, Math.PI);
      spiral(gr, cx, cy + (cy < TH / 2 ? 58 : -58), 18, 1.2, -d, Math.PI / 2);
    });
    // 拱顶两侧卷草
    const ay = Y(WIN.v1 - .03);
    [[X(.17), 1], [X(.83), -1]].forEach(([ax, d]) => { gr.lineWidth = 5; spiral(gr, ax, ay - 20, 26, 1.4, d, Math.PI); h.lineWidth = 10; spiral(h, ax, ay - 20, 26, 1.4, d, Math.PI); });
    // 侧边珠粒
    h.fillStyle = gray(.92);
    for (let i = 0; i < 9; i++) { const yy = Y(WIN.v0 + .05 + i * .065); [X(.036), X(.964)].forEach(xx => { h.beginPath(); h.arc(xx, yy, 6, 0, 7); h.fill(); }); }
  } else if (style === 'scifi') {
    gr.lineWidth = 4;
    const paths = [[[.03, .3], [.03, .5], [.05, .52], [.05, .7], [.03, .72], [.03, .86]], [[.97, .3], [.97, .45], [.95, .47], [.95, .66], [.97, .68], [.97, .86]],
      [[.2, .978], [.26, .985], [.74, .985], [.8, .978]], [[.2, .025], [.3, .018], [.7, .018], [.8, .025]]];
    paths.forEach(p => { gr.beginPath(); p.forEach(([u, vv], i) => i ? gr.lineTo(X(u), Y(vv)) : gr.moveTo(X(u), Y(vv))); gr.stroke(); p.forEach(([u, vv]) => { gr.beginPath(); gr.arc(X(u), Y(vv), 5, 0, 7); gr.fill(); }); });
    // 六角螺栓
    h.fillStyle = gray(.9); h.strokeStyle = gray(.4); h.lineWidth = 3;
    [[.035, .035], [.965, .035], [.035, .965], [.965, .965], [.5, .253], [.035, .25], [.965, .25]].forEach(([u, vv]) => {
      h.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; h.lineTo(X(u) + Math.cos(a) * 15, Y(vv) + Math.sin(a) * 15); } h.closePath(); h.fill(); h.stroke();
    });
    // 刻度条
    for (let i = 0; i < 24; i++) { gr.lineWidth = 2; const yy = Y(.3 + i * .023); gr.beginPath(); gr.moveTo(X(.013), yy); gr.lineTo(X(i % 4 ? .022 : .028), yy); gr.stroke(); gr.beginPath(); gr.moveTo(X(.987), yy); gr.lineTo(X(i % 4 ? .978 : .972), yy); gr.stroke(); }
  } else {
    gr.lineWidth = 2.5; rrect(gr, 26, 26, TW - 52, TH - 52, R - 8); gr.stroke();
    h.fillStyle = gray(.85);
    [[.5, .894], [.5, .252]].forEach(([u, vv]) => { h.beginPath(); h.arc(X(u), Y(vv), 7, 0, 7); h.fill(); });
  }

  // 符文（左右两侧竖排）
  ru.lineWidth = 3.4; h.lineWidth = 4; h.strokeStyle = gray(.3);
  const rs = 13, rx = [X(.036), X(.964)];
  if (style !== 'classic') { rx[0] = X(.04); rx[1] = X(.96); }
  let seed = (name || '').split('').reduce((a, c) => a + c.charCodeAt(0), 7);
  for (let i = 0; i < 12; i++) {
    const yy = Y(.82 - i * .047);
    rx.forEach((xx, k) => { const s = seed + i * 3 + k * 101; if (style === 'classic' && i % 2 === 0) return; rune(ru, xx, yy, rs, s); rune(h, xx, yy, rs, s); });
  }
  // 信息框两侧小符文
  for (let i = 0; i < 4; i++) { const s = seed + 500 + i; rune(ru, X(.1) + i * 26, Y(.06), 9, s); rune(ru, X(.9) - i * 26, Y(.06), 9, s + 50); }

  // ---------- 文字 ----------
  const nameFont = `900 64px "Noto Serif SC", "Songti SC", "STSong", serif`;
  const cy = (ny0 + ny1) / 2 + 2;
  const drawBoth = (fn) => { fn(h, gray(.97)); fn(fo, '#fff'); };
  // 稀有度星星
  const stars = { N: 1, R: 2, SR: 3, SSR: 4 }[rarity] || 1;
  drawBoth((c, col) => { c.fillStyle = col; for (let i = 0; i < stars; i++) star(c, nx0 + 40 + i * 30, cy, 13); });
  // 名字
  drawBoth((c, col) => {
    c.fillStyle = col; c.font = nameFont; c.textAlign = 'center'; c.textBaseline = 'middle';
    let fs = 64; c.font = nameFont.replace('64px', fs + 'px');
    while (c.measureText(name).width > (nx1 - nx0) - 280 && fs > 34) { fs -= 2; c.font = nameFont.replace('64px', fs + 'px'); }
    c.fillText(name, TW / 2, cy + 2);
  });
  // 元素图标
  drawBoth((c, col) => { c.fillStyle = col; c.strokeStyle = col; c.lineWidth = .16; const k = drawElementIcon(c, element, nx1 - 50, cy, 24); c[k](); });
  // 描述
  h.fillStyle = gray(.62); h.font = `500 31px "Noto Serif SC", serif`; h.textAlign = 'left'; h.textBaseline = 'top';
  const lines = wrapText(h, desc || '', ix1 - ix0 - 90);
  fo.fillStyle = 'rgb(150,150,150)'; fo.font = h.font; fo.textAlign = 'left'; fo.textBaseline = 'top';
  lines.forEach((l, i) => { h.fillText(l, ix0 + 44, iy0 + 36 + i * 44); fo.fillText(l, ix0 + 44, iy0 + 36 + i * 44); });
  // 数值
  const sy = iy1 - 52;
  drawBoth((c, col) => {
    c.fillStyle = col; c.textBaseline = 'middle';
    c.font = `900 30px "Noto Serif SC", serif`; c.textAlign = 'left';
    c.fillText('攻', ix0 + 44, sy); c.fillText('守', ix0 + 250, sy);
    c.font = `700 44px "Cinzel", "Times New Roman", serif`;
    c.fillText(String(atk), ix0 + 88, sy + 2); c.fillText(String(def), ix0 + 294, sy + 2);
    c.font = `700 25px "Cinzel", "Times New Roman", serif`; c.textAlign = 'right';
    c.fillText(serial, ix1 - 40, sy + 2);
  });
  h.strokeStyle = gray(.75); h.lineWidth = 3; h.beginPath(); h.moveTo(ix0 + 40, sy - 34); h.lineTo(ix1 - 40, sy - 34); h.stroke();

  return pack(H, G, B, A, 1.1);
}

// ---------- 卡背 ----------
export function backTexture(rarity) {
  const H = mk(), G = mk(), B = mk(), A = mk();
  const h = H.getContext('2d'), gr = G.getContext('2d'), fo = B.getContext('2d'), ru = A.getContext('2d');
  [gr, fo, ru].forEach(c => { c.fillStyle = '#000'; c.fillRect(0, 0, TW, TH); c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineCap = 'round'; });
  const gray = n => { const v = Math.round(n * 255); return `rgb(${v},${v},${v})`; };
  h.fillStyle = gray(.45); h.fillRect(0, 0, TW, TH);
  for (let i = 0; i < 6; i++) { h.strokeStyle = gray(.6 + i * .06); h.lineWidth = 22 - i * 3.2; rrect(h, 12, 12, TW - 24, TH - 24, 34); h.stroke(); }
  // 扭索纹
  gr.lineWidth = 1.6;
  for (let k = 0; k < 26; k++) {
    gr.beginPath();
    for (let x = 50; x <= TW - 50; x += 4) { const yy = 70 + k * 50 + Math.sin(x * .028 + k * .9) * 18 + Math.sin(x * .011 - k) * 10; x === 50 ? gr.moveTo(x, yy) : gr.lineTo(x, yy); }
    gr.stroke();
  }
  const cx = TW / 2, cy = TH / 2;
  // 圆章
  h.fillStyle = gray(.3); h.beginPath(); h.arc(cx, cy, 330, 0, 7); h.fill();
  gr.save(); gr.globalCompositeOperation = 'destination-out'; gr.beginPath(); gr.arc(cx, cy, 335, 0, 7); gr.fill(); gr.restore();
  [330, 300, 210, 120].forEach((r, i) => { h.strokeStyle = gray(.85); h.lineWidth = i ? 8 : 16; h.beginPath(); h.arc(cx, cy, r, 0, 7); h.stroke(); });
  fo.lineWidth = 5; [300, 120].forEach(r => { fo.beginPath(); fo.arc(cx, cy, r, 0, 7); fo.stroke(); });
  gr.lineWidth = 3;
  for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24; gr.beginPath(); gr.moveTo(cx + Math.cos(a) * 125, cy + Math.sin(a) * 125); gr.lineTo(cx + Math.cos(a) * (i % 2 ? 190 : 205), cy + Math.sin(a) * (i % 2 ? 190 : 205)); gr.stroke(); }
  // 符文环
  ru.lineWidth = 4; h.strokeStyle = gray(.35); h.lineWidth = 5;
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; const x = cx + Math.cos(a) * 255, y = cy + Math.sin(a) * 255; ru.save(); ru.translate(x, y); ru.rotate(a + Math.PI / 2); rune(ru, 0, 0, 16, i * 7 + 3); ru.restore(); h.save(); h.translate(x, y); h.rotate(a + Math.PI / 2); rune(h, 0, 0, 16, i * 7 + 3); h.restore(); }
  // 中心星徽
  const st = (c, col, r) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + i * Math.PI / 8, rr = i % 2 ? r * .38 : r * (i % 4 ? .7 : 1); c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } c.closePath(); c.fill(); };
  st(h, gray(.95), 100); st(fo, '#fff', 100);
  // 文字
  [h, fo].forEach((c, i) => { c.fillStyle = i ? '#fff' : gray(.95); c.font = `900 52px "Noto Serif SC", serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('立 体 卡 牌', cx, cy + 430); c.font = `700 26px "Cinzel", serif`; c.fillText('HOLO · CARD · ' + rarity, cx, cy - 420); });
  return pack(H, G, B, A, 1.2);
}

function pack(H, G, B, A, blurH) {
  const hb = mk(), hg = hb.getContext('2d');
  hg.filter = `blur(${blurH}px)`; hg.drawImage(H, 0, 0); hg.filter = 'none';
  const ds = [hb, G, B, A].map(c => c.getContext('2d').getImageData(0, 0, TW, TH).data);
  const out = new Uint8Array(TW * TH * 4);
  for (let y = 0; y < TH; y++) {
    const src = y * TW * 4, dst = (TH - 1 - y) * TW * 4;
    for (let x = 0; x < TW; x++) {
      const i = src + x * 4, o = dst + x * 4;
      out[o] = ds[0][i]; out[o + 1] = ds[1][i]; out[o + 2] = ds[2][i]; out[o + 3] = ds[3][i];
    }
  }
  return { data: out, w: TW, h: TH };
}

// ---------- 示例画面：浮空岛与水晶 ----------
export function demoScene(W = 720, Hh = 1006) {
  const col = mk(W, Hh), dep = mk(W, Hh);
  const c = col.getContext('2d'), d = dep.getContext('2d');
  const rnd = mulberry(42);
  const both = (fc, fd, draw) => { c.fillStyle = fc; d.fillStyle = fd; draw(c); draw(d); };
  const g = (ctx, y0, y1, stops) => { const gr = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, s]) => gr.addColorStop(o, s)); return gr; };
  const dg = (n) => `rgb(${Math.round(n * 255)},${Math.round(n * 255)},${Math.round(n * 255)})`;
  // 天空
  c.fillStyle = g(c, 0, Hh, [[0, '#2f5fc4'], [.42, '#7fb0ea'], [.7, '#f4d6b0'], [1, '#f7c99a']]); c.fillRect(0, 0, W, Hh);
  d.fillStyle = '#000'; d.fillRect(0, 0, W, Hh);
  const sun = c.createRadialGradient(W * .72, Hh * .3, 10, W * .72, Hh * .3, 360); sun.addColorStop(0, 'rgba(255,248,225,.95)'); sun.addColorStop(.12, 'rgba(255,236,190,.6)'); sun.addColorStop(1, 'rgba(255,220,170,0)');
  c.fillStyle = sun; c.fillRect(0, 0, W, Hh);
  // 云
  c.save(); c.filter = 'blur(10px)';
  for (let i = 0; i < 26; i++) { const x = rnd() * W, y = Hh * (.12 + rnd() * .4), r = 40 + rnd() * 90; c.fillStyle = `rgba(255,255,255,${.25 + rnd() * .35})`; c.beginPath(); c.ellipse(x, y, r * 1.8, r * .55, 0, 0, 7); c.fill(); }
  c.restore();
  // 远山
  const ridge = (y, amp, seed, cf, df) => {
    const r = mulberry(seed); const pts = []; let yy = y;
    for (let x = -20; x <= W + 20; x += 18) { yy += (r() - .5) * amp; yy = y + (yy - y) * .85; pts.push([x, yy - Math.sin(x * .01 + seed) * amp * 1.4]); }
    both(cf, df, ctx => { ctx.beginPath(); ctx.moveTo(-20, Hh); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(W + 20, Hh); ctx.closePath(); ctx.fill(); });
  };
  ridge(Hh * .6, 46, 3, g(c, Hh * .5, Hh, [[0, '#8fa9d6'], [1, '#c7cfe0']]), dg(.1));
  ridge(Hh * .68, 40, 7, g(c, Hh * .6, Hh, [[0, '#5d7db8'], [1, '#9fb0cf']]), dg(.18));
  ridge(Hh * .78, 30, 11, g(c, Hh * .7, Hh, [[0, '#3e6a7a'], [1, '#6e8c86']]), dg(.3));
  // 前景草地
  ridge(Hh * .93, 18, 19, g(c, Hh * .85, Hh, [[0, '#3f7a4a'], [1, '#2a5233']]), dg(.55));
  // 小浮石
  [[.16, .5, 34], [.86, .44, 26], [.8, .7, 20], [.22, .3, 16]].forEach(([u, vv, r]) => {
    const x = u * W, y = vv * Hh;
    const rg = c.createLinearGradient(x, y - r, x, y + r * 1.6); rg.addColorStop(0, '#7f9a5c'); rg.addColorStop(.25, '#6d6150'); rg.addColorStop(1, '#3a3330');
    const rd = d.createRadialGradient(x, y, 0, x, y, r * 1.6); rd.addColorStop(0, dg(.66)); rd.addColorStop(1, dg(.55));
    both(rg, rd, ctx => { ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x, y - r * .5, x + r, y); ctx.lineTo(x + r * .3, y + r * 1.5); ctx.lineTo(x - r * .2, y + r * 1.2); ctx.closePath(); ctx.fill(); });
  });
  // 浮空岛主体
  const ix = W * .5, iy = Hh * .6, iw = W * .36;
  const islandPath = (ctx) => {
    ctx.beginPath(); ctx.moveTo(ix - iw, iy);
    ctx.bezierCurveTo(ix - iw * .6, iy - 34, ix + iw * .6, iy - 34, ix + iw, iy);
    ctx.lineTo(ix + iw * .82, iy + 40); ctx.lineTo(ix + iw * .7, iy + 90); ctx.lineTo(ix + iw * .45, iy + 130); ctx.lineTo(ix + iw * .3, iy + 210);
    ctx.lineTo(ix + iw * .12, iy + 250); ctx.lineTo(ix, iy + 330); ctx.lineTo(ix - iw * .14, iy + 240); ctx.lineTo(ix - iw * .32, iy + 190);
    ctx.lineTo(ix - iw * .5, iy + 120); ctx.lineTo(ix - iw * .72, iy + 80); ctx.lineTo(ix - iw * .86, iy + 36); ctx.closePath();
  };
  const rock = c.createLinearGradient(ix - iw, iy, ix + iw, iy + 300); rock.addColorStop(0, '#8a7560'); rock.addColorStop(.5, '#5e4d42'); rock.addColorStop(1, '#2f2730');
  const rockD = d.createRadialGradient(ix, iy + 40, 10, ix, iy + 60, iw * 1.15); rockD.addColorStop(0, dg(.95)); rockD.addColorStop(1, dg(.72));
  both(rock, rockD, islandPath);
  // 岩石纹理
  c.save(); islandPath(c); c.clip();
  for (let i = 0; i < 70; i++) { const x = ix + (rnd() - .5) * iw * 2, y = iy + rnd() * 300; c.strokeStyle = `rgba(30,20,20,${.15 + rnd() * .25})`; c.lineWidth = 1 + rnd() * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd() - .5) * 30, y + 10 + rnd() * 40); c.stroke(); }
  const sh = c.createLinearGradient(ix - iw, 0, ix + iw, 0); sh.addColorStop(0, 'rgba(255,220,180,.25)'); sh.addColorStop(.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = sh; c.fillRect(0, 0, W, Hh);
  c.restore();
  // 草顶
  const grass = c.createLinearGradient(0, iy - 40, 0, iy + 20); grass.addColorStop(0, '#9bd36a'); grass.addColorStop(1, '#4f8f3a');
  both(grass, dg(.97), ctx => { ctx.beginPath(); ctx.moveTo(ix - iw * 1.02, iy + 4); ctx.bezierCurveTo(ix - iw * .6, iy - 40, ix + iw * .6, iy - 40, ix + iw * 1.02, iy + 4); ctx.bezierCurveTo(ix + iw * .5, iy + 22, ix - iw * .5, iy + 22, ix - iw * 1.02, iy + 4); ctx.fill(); });
  // 垂下的藤蔓
  c.strokeStyle = '#3f7f39'; d.strokeStyle = dg(.9);
  for (let i = 0; i < 9; i++) { const x = ix - iw * .8 + i * iw * .2 + rnd() * 10, len = 40 + rnd() * 90; [c, d].forEach(ctx => { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, iy + 12); ctx.quadraticCurveTo(x + 10, iy + len * .5, x - 4, iy + len); ctx.stroke(); }); }
  // 瀑布
  const wf = c.createLinearGradient(0, iy, 0, Hh); wf.addColorStop(0, 'rgba(235,248,255,.95)'); wf.addColorStop(1, 'rgba(235,248,255,0)');
  c.fillStyle = wf; c.fillRect(ix + iw * .58, iy + 8, 14, Hh - iy);
  // 小树
  const tx = ix - iw * .55, ty = iy - 18;
  c.strokeStyle = '#4a3326'; c.lineWidth = 9; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx + 6, ty - 70); c.stroke();
  d.strokeStyle = dg(.98); d.lineWidth = 9; d.beginPath(); d.moveTo(tx, ty); d.lineTo(tx + 6, ty - 70); d.stroke();
  for (let i = 0; i < 7; i++) { const x = tx + 6 + (rnd() - .5) * 70, y = ty - 80 + (rnd() - .5) * 50, r = 26 + rnd() * 18; const lg = c.createRadialGradient(x - 8, y - 8, 2, x, y, r); lg.addColorStop(0, '#b6e27f'); lg.addColorStop(1, '#3d7b39'); both(lg, dg(.99), ctx => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }); }
  // 水晶簇
  const crystal = (x, y, w, hgt, lean, hue) => {
    const pts = [[x - w, y], [x - w * .8 + lean * .6, y - hgt * .78], [x + lean, y - hgt], [x + w * .8 + lean * .6, y - hgt * .78], [x + w, y]];
    const cg = c.createLinearGradient(x - w, y - hgt, x + w, y);
    cg.addColorStop(0, `hsl(${hue},95%,88%)`); cg.addColorStop(.45, `hsl(${hue + 15},85%,62%)`); cg.addColorStop(1, `hsl(${hue + 35},80%,32%)`);
    const cd = d.createLinearGradient(x - w, 0, x + w, 0); cd.addColorStop(0, dg(.97)); cd.addColorStop(.5, dg(1)); cd.addColorStop(1, dg(.96));
    both(cg, cd, ctx => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); });
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(pts[1][0], pts[1][1]); c.lineTo(pts[2][0], pts[2][1]); c.lineTo(x + lean * .3, y); c.lineTo(x - w * .5, y); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(pts[2][0], pts[2][1]); c.lineTo(x + lean * .3, y); c.stroke();
  };
  const glow = c.createRadialGradient(ix + 20, iy - 150, 10, ix + 20, iy - 150, 220); glow.addColorStop(0, 'rgba(190,150,255,.55)'); glow.addColorStop(1, 'rgba(190,150,255,0)');
  c.fillStyle = glow; c.fillRect(0, 0, W, Hh);
  crystal(ix + 70, iy - 14, 26, 150, 22, 190);
  crystal(ix - 40, iy - 12, 24, 170, -26, 265);
  crystal(ix + 12, iy - 16, 44, 330, 6, 250);
  crystal(ix + 110, iy - 8, 16, 90, 30, 210);
  crystal(ix - 90, iy - 6, 16, 80, -24, 280);
  // 深度平滑
  const dd = mk(W, Hh), ddc = dd.getContext('2d'); ddc.filter = 'blur(2px)'; ddc.drawImage(dep, 0, 0);
  const px = ddc.getImageData(0, 0, W, Hh).data, depth = new Float32Array(W * Hh);
  for (let i = 0; i < W * Hh; i++) depth[i] = px[i * 4] / 255;
  return { canvas: col, depth, w: W, h: Hh };
}
