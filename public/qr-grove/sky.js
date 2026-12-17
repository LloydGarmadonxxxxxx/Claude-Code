// 天空：按季节画一张通透的渐变天空，有积云、太阳光晕、光束和星星。
// 只在“树”模式显示，“码”模式下完全透明，不影响扫码。
import { rng } from './qr.js?v=1797532336';

const rgba = (hex, a = 1) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

// 你画的天空图：按需加载，解码好了才用
const imgCache = new Map();
export function loadSkyImage(src) {
  if (!src) return Promise.resolve(null);
  let e = imgCache.get(src);
  if (!e) {
    const img = new Image();
    img.decoding = 'async';
    e = { img, ready: false };
    e.p = new Promise((res) => {
      img.onload = () => { e.ready = true; res(img); };
      img.onerror = () => res(null);
    });
    img.src = new URL(src, import.meta.url).href;
    imgCache.set(src, e);
  }
  return e.p;
}
function readyImage(sky) {
  const e = sky.image && imgCache.get(sky.image.src);
  return e && e.ready ? e.img : null;
}
// 图片铺满画布（像 object-fit: cover），ax/ay 决定裁掉哪边
function coverRect(W, H, img, im) {
  const k = Math.max(W / img.width, H / img.height);
  const w = img.width * k, h = img.height * k;
  return { x: (W - w) * (im.ax ?? 0.5), y: (H - h) * (im.ay ?? 0), w, h };
}
// 太阳在画布上的位置：用图片时跟着图里的太阳走
function sunAt(W, H, sky) {
  const img = readyImage(sky);
  if (img) {
    const r = coverRect(W, H, img, sky.image);
    return { x: r.x + sky.image.sun[0] * r.w, y: r.y + sky.image.sun[1] * r.h };
  }
  return { x: sky.sun.x * W, y: sky.sun.y * H };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
}

// 一朵积云：先画出轮廓，再在轮廓里一团一团地打光
function cloud(ctx, cx, cy, w, h, sun, c, rand, alpha) {
  const puffs = [];
  const n = Math.min(c.tall > 0 ? 34 : 22, Math.round(14 + (w / h) * 10));
  for (let i = 0; i < n; i++) {
    const u = Math.pow(rand(), 0.9);
    const x = cx + (u - 0.5) * w * 0.92;
    const prof = Math.sqrt(Math.max(0.04, 1 - Math.pow(2 * u - 1, 2)));
    const r = h * (0.13 + 0.24 * prof) * (0.75 + rand() * 0.5);
    const y = cy - prof * h * (0.25 + rand() * 0.6) + r * 0.25;
    puffs.push({ x, y, r });
    // 边上的小团，让轮廓细碎一些
    if (c.tall > 0 && rand() < 0.7) {
      const a = -Math.PI / 2 + (rand() - 0.5) * 2.2;
      const rr = r * (0.3 + rand() * 0.25);
      puffs.push({ x: x + Math.cos(a) * r * 0.85, y: y + Math.sin(a) * r * 0.85, r: rr });
    }
  }
  // 顶上几团大的，让云更高耸
  for (let i = 0; i < Math.round(c.tall * 4); i++) {
    const x = cx + (rand() - 0.5) * w * 0.4;
    const r = h * (0.28 + rand() * 0.18);
    puffs.push({ x, y: cy - h * (0.55 + rand() * 0.35) + r * 0.3, r });
  }
  puffs.sort((a, b) => a.y - b.y);
  const pad = h * 0.7;
  const ox = cx - w / 2 - pad, oy = cy - h * 1.35 - pad;
  const oc = makeCanvas(w + pad * 2, h * 1.6 + pad * 2);
  const g = oc.getContext('2d');
  g.translate(-ox, -oy);
  // 轮廓
  g.filter = `blur(${Math.max(0.6, h * 0.018)}px)`;
  g.fillStyle = '#fff';
  g.beginPath();
  for (const p of puffs) { g.moveTo(p.x + p.r, p.y); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); }
  g.fill();
  g.filter = 'none';
  // 底部压平
  g.globalCompositeOperation = 'destination-out';
  const fb = g.createLinearGradient(0, cy - h * 0.06, 0, cy + h * 0.22);
  fb.addColorStop(0, 'rgba(0,0,0,0)'); fb.addColorStop(1, 'rgba(0,0,0,1)');
  g.fillStyle = fb; g.fillRect(ox, cy - h * 0.06, oc.width, oc.height);
  // 整体明暗：朝太阳的一边亮
  g.globalCompositeOperation = 'source-atop';
  let dx = sun.x - cx, dy = sun.y - (cy - h * 0.4);
  const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl;
  const base = g.createLinearGradient(cx + dx * h, cy - h * 0.4 + dy * h, cx - dx * h, cy - h * 0.4 - dy * h);
  base.addColorStop(0, c.lit); base.addColorStop(0.4, c.lit); base.addColorStop(0.7, c.mid); base.addColorStop(1, c.shade);
  g.fillStyle = base; g.fillRect(ox, oy, oc.width, oc.height);
  // 每一团单独打光：背光一侧一圈淡淡的阴影，朝光一侧提亮，像花椰菜一样一团团鼓起来
  for (const p of puffs) {
    const sx = p.x - dx * p.r * 0.12, sy = p.y - dy * p.r * 0.12;
    const ring = g.createRadialGradient(sx, sy, p.r * 0.55, sx, sy, p.r * 1.02);
    ring.addColorStop(0, rgba(c.shade, 0));
    ring.addColorStop(0.75, rgba(c.shade, 0.28));
    ring.addColorStop(1, rgba(c.shade, 0));
    g.fillStyle = ring;
    g.beginPath(); g.arc(sx, sy, p.r * 1.02, 0, Math.PI * 2); g.fill();
    const gx = p.x + dx * p.r * 0.42, gy = p.y + dy * p.r * 0.42;
    const rg = g.createRadialGradient(gx, gy, 0, gx, gy, p.r * 0.95);
    rg.addColorStop(0, rgba(c.lit, 0.95));
    rg.addColorStop(0.5, rgba(c.lit, 0.55));
    rg.addColorStop(0.82, rgba(c.mid, 0.2));
    rg.addColorStop(1, rgba(c.mid, 0));
    g.fillStyle = rg;
    g.beginPath(); g.arc(gx, gy, p.r * 0.95, 0, Math.PI * 2); g.fill();
  }
  // 朝太阳的边缘一道亮边
  g.filter = 'none';
  for (const p of puffs) {
    const gx = p.x + dx * p.r * 0.78, gy = p.y + dy * p.r * 0.78;
    const rg = g.createRadialGradient(gx, gy, 0, gx, gy, p.r * 0.5);
    rg.addColorStop(0, rgba(c.rim, 0.7)); rg.addColorStop(1, rgba(c.rim, 0));
    g.fillStyle = rg;
    g.beginPath(); g.arc(gx, gy, p.r * 0.5, 0, Math.PI * 2); g.fill();
  }
  // 底部融进天色
  const bf = g.createLinearGradient(0, cy - h * 0.35, 0, cy + h * 0.1);
  bf.addColorStop(0, rgba(c.base, 0)); bf.addColorStop(1, rgba(c.base, 0.55));
  g.fillStyle = bf; g.fillRect(ox, cy - h * 0.35, oc.width, h);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(oc, ox, oy);
  ctx.restore();
}

// 画整张天空。W/H 是像素尺寸，cx/cy 用来把太阳放在画面左上或右上
export function paintSky(ctx, W, H, sky, seed = 7) {
  const rand = rng(seed * 13 + 5);
  const S = Math.min(W, H), L = Math.max(W, H);
  ctx.save();
  // 渐变底色
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  for (const [t, col] of sky.stops) bg.addColorStop(t, col);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // 有手绘天空图就直接用它，只在底部加一层很薄的雾
  if (sky.image) {
    const img = readyImage(sky);
    if (img) {
      const r = coverRect(W, H, img, sky.image);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, r.x, r.y, r.w, r.h);
      const ha = sky.image.haze ?? 0.3;
      if (ha > 0) {
        const hz = ctx.createLinearGradient(0, H * 0.7, 0, H);
        hz.addColorStop(0, rgba(sky.haze, 0)); hz.addColorStop(1, rgba(sky.haze, ha));
        ctx.fillStyle = hz; ctx.fillRect(0, H * 0.7, W, H * 0.3);
      }
    }
    ctx.restore();
    return;
  }

  const sun = { x: sky.sun.x * W, y: sky.sun.y * H };

  // 星星
  if (sky.stars) {
    for (let i = 0; i < sky.stars; i++) {
      const x = rand() * W, y = Math.pow(rand(), 1.6) * H * 0.75;
      const r = (rand() < 0.08 ? 1.6 : 0.7 + rand() * 0.7) * S / 900;
      const a = 0.35 + rand() * 0.65;
      ctx.fillStyle = `rgba(255,255,255,${a * (1 - y / (H * 0.85))})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      if (r > 1.2 * S / 900 && rand() < 0.4) {
        const sg = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
        sg.addColorStop(0, 'rgba(200,225,255,0.35)'); sg.addColorStop(1, 'rgba(200,225,255,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // 太阳/月亮的大光晕
  const R = L * sky.sun.r;
  ctx.globalCompositeOperation = 'screen';
  const halo = ctx.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, R);
  halo.addColorStop(0, rgba(sky.sun.color, 0.95));
  halo.addColorStop(0.08, rgba(sky.sun.color, 0.7));
  halo.addColorStop(0.3, rgba(sky.sun.color, 0.28));
  halo.addColorStop(0.65, rgba(sky.sun.color, 0.08));
  halo.addColorStop(1, rgba(sky.sun.color, 0));
  ctx.fillStyle = halo; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';

  // 远处的云（淡、偏天色）
  const cl = sky.clouds;
  const far = cl.far || 0;
  for (let i = 0; i < far; i++) {
    const w = W * (0.18 + rand() * 0.3), h = w * (0.18 + rand() * 0.12);
    const x = rand() * W, y = H * (cl.farBand[0] + rand() * (cl.farBand[1] - cl.farBand[0]));
    cloud(ctx, x, y, w, h, sun, { ...cl, tall: 0 }, rand, 0.55);
  }
  // 近处的大云
  const slots = [];
  for (let i = 0; i < cl.count; i++) {
    let x, tries = 0;
    do { x = (0.04 + rand() * 0.92) * W; tries++; } while (tries < 12 && slots.some((s) => Math.abs(s - x) < W * 0.18));
    slots.push(x);
    const w = L * (cl.size[0] + rand() * (cl.size[1] - cl.size[0]));
    const h = w * (0.32 + cl.tall * 0.35) * (0.8 + rand() * 0.4);
    const y = H * (cl.band[0] + rand() * (cl.band[1] - cl.band[0]));
    cloud(ctx, x, y, w, h, sun, cl, rand, 1);
  }

  // 地平线的一层暖色薄雾
  const hz = ctx.createLinearGradient(0, H * 0.62, 0, H);
  hz.addColorStop(0, rgba(sky.haze, 0)); hz.addColorStop(1, rgba(sky.haze, sky.hazeA ?? 0.55));
  ctx.fillStyle = hz; ctx.fillRect(0, H * 0.62, W, H * 0.38);
  ctx.restore();
}

// 画在最上面的一层：太阳的眩光和镜头光斑（透明背景）
export function paintGlare(ctx, W, H, sky) {
  ctx.clearRect(0, 0, W, H);
  const L = Math.max(W, H), S = Math.min(W, H);
  const { x: sx, y: sy } = sunAt(W, H, sky);
  const painted = !!sky.image;
  const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, L * 0.55);
  const a = painted ? (sky.image.glare ?? 0.4) : sky.glare;
  g.addColorStop(0, rgba(sky.sun.color, 0.55 * a));
  g.addColorStop(0.15, rgba(sky.sun.color, 0.22 * a));
  g.addColorStop(0.5, rgba(sky.sun.color, 0.05 * a));
  g.addColorStop(1, rgba(sky.sun.color, 0));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // 手绘图里已经有太阳、光束和光斑，这里只留一层柔光，把光洒到树上
  if (painted) return;
  // 星芒
  ctx.save();
  ctx.translate(sx, sy);
  ctx.filter = `blur(${S * 0.004}px)`;
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 4 + (i % 2) * 0.2);
    const len = S * (i % 2 ? 0.1 : 0.18) * a;
    const lg = ctx.createLinearGradient(-len, 0, len, 0);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.5, `rgba(255,255,255,${0.32 * a})`);
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(-len, -S * 0.003, len * 2, S * 0.006);
  }
  ctx.filter = 'none';
  ctx.restore();
  // 光束：从太阳斜着往下照
  if (sky.rays) {
    const rc = makeCanvas(W, H);
    const rx = rc.getContext('2d');
    const sun = { x: sky.sun.x * W, y: sky.sun.y * H };
    const rand = rng(29);
    const aim = Math.atan2(H * 0.6 - sun.y, W * 0.5 - sun.x);
    for (let i = 0; i < 9; i++) {
      const a = aim + (rand() - 0.5) * 1.1;
      const spread = 0.02 + rand() * 0.05;
      const len = L * (0.7 + rand() * 0.6);
      const gr = rx.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, len);
      const al = sky.rays * (0.4 + rand() * 0.6);
      gr.addColorStop(0, rgba(sky.sun.color, al));
      gr.addColorStop(0.5, rgba(sky.sun.color, al * 0.45));
      gr.addColorStop(1, rgba(sky.sun.color, 0));
      rx.fillStyle = gr;
      rx.beginPath();
      rx.moveTo(sun.x, sun.y);
      rx.lineTo(sun.x + Math.cos(a - spread) * len, sun.y + Math.sin(a - spread) * len);
      rx.lineTo(sun.x + Math.cos(a + spread) * len, sun.y + Math.sin(a + spread) * len);
      rx.closePath(); rx.fill();
    }
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.filter = `blur(${S * 0.012}px)`;
    ctx.drawImage(rc, 0, 0);
    ctx.restore();
  }

  // 沿着太阳到画面中心那条线的几个光斑
  if (sky.flare) {
    const cx = W * 0.5, cy = H * 0.5;
    const spots = [[0.35, 0.018, 0.10], [0.62, 0.05, 0.05], [0.9, 0.012, 0.12], [1.25, 0.08, 0.035], [1.5, 0.026, 0.07]];
    for (const [t, r, al] of spots) {
      const x = sx + (cx - sx) * t * 1.4, y = sy + (cy - sy) * t * 1.4;
      const rr = S * r;
      const fg = ctx.createRadialGradient(x, y, rr * 0.6, x, y, rr);
      fg.addColorStop(0, rgba(sky.flare, al * a));
      fg.addColorStop(0.85, rgba(sky.flare, al * 1.4 * a));
      fg.addColorStop(1, rgba(sky.flare, 0));
      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
    }
  }
}

// 管理页面上的两层画布
export class SkyLayer {
  constructor(skyCanvas, glareCanvas) {
    this.sky = skyCanvas; this.glare = glareCanvas;
    this.opacity = -1;
    this.season = null;
  }
  set(season, seed) {
    const changed = this.season && this.season !== season;
    if (changed && this.opacity > 0.02) this.crossfade();
    this.season = season; this.seed = seed;
    // 稍后再画，不卡住树收起来的动画
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.paint(), changed ? 60 : 0);
  }
  crossfade() {
    const old = makeCanvas(this.sky.width, this.sky.height);
    old.getContext('2d').drawImage(this.sky, 0, 0);
    old.className = 'sky-fade';
    old.style.opacity = this.sky.style.opacity;
    this.sky.after(old);
    requestAnimationFrame(() => requestAnimationFrame(() => { old.style.opacity = '0'; }));
    setTimeout(() => old.remove(), 1400);
  }
  paint() {
    if (!this.season) return;
    const season = this.season;
    if (season.sky.image && !readyImage(season.sky)) {
      // 图还没下载好：先画渐变底色，下好了再重画
      loadSkyImage(season.sky.image.src).then((img) => { if (img && this.season === season) this.paint(); });
    }
    const w = window.innerWidth, h = window.innerHeight;
    // 天空很柔和，不需要满分辨率；最长边限制在 1280 像素，平板上也画得快
    const k = Math.min(Math.min(window.devicePixelRatio || 1, 2) * 0.75, 1280 / Math.max(w, h));
    for (const cv of [this.sky, this.glare]) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); }
    paintSky(this.sky.getContext('2d'), this.sky.width, this.sky.height, this.season.sky, this.seed || 7);
    paintGlare(this.glare.getContext('2d'), this.glare.width, this.glare.height, this.season.sky);
  }
  setOpacity(o) {
    if (Math.abs(o - this.opacity) < 0.004) return;
    this.opacity = o;
    this.sky.style.opacity = o.toFixed(3);
    this.glare.style.opacity = o.toFixed(3);
    this.sky.style.visibility = this.glare.style.visibility = o > 0.001 ? 'visible' : 'hidden';
  }
}
