// 长一棵树：先定树冠里一团团叶簇的位置，枝条自己找路连过去，
// 再把叶子撒在叶簇表面，最后算好每片叶子照到多少光。
// 岛的大小固定是 20×20，树高约 17，跟码的格子多少无关，所以再长的内容也一样流畅。
import { rng } from './qr.js?v=1797906407';

const TAU = Math.PI * 2;
const V = (x, y, z) => ({ x, y, z });
const sub = (a, b) => V(a.x - b.x, a.y - b.y, a.z - b.z);
const len = (a) => Math.hypot(a.x, a.y, a.z);
const norm = (a) => { const l = len(a) || 1; return V(a.x / l, a.y / l, a.z / l); };
const mix = (a, b, t) => V(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);
const cross = (a, b) => V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);

// ---------- 骨架 ----------
class Skeleton {
  constructor(rand) { this.n = []; this.rand = rand; }
  add(p, parent, dir) { this.n.push({ p, parent, dir, kids: 0, r: 0, d: parent < 0 ? 0 : this.n[parent].d + len(sub(p, this.n[parent].p)) }); return this.n.length - 1; }
  line(from, to, step, wob, startDir) {
    // 从 from 节点弯着长到 to：起头顺着原来的方向，末端朝目标
    const a = this.n[from], L = len(sub(to, a.p)); const N = Math.max(2, Math.ceil(L / step));
    const d0 = startDir || a.dir; const c1 = V(a.p.x + d0.x * L * 0.38, a.p.y + d0.y * L * 0.38, a.p.z + d0.z * L * 0.38);
    const c2 = V(to.x - (to.x - a.p.x) * 0.25, to.y - Math.abs(to.y - a.p.y) * 0.10 - L * 0.04, to.z - (to.z - a.p.z) * 0.25);
    let prev = from; const r = this.rand; const w1 = r() * 9, w2 = r() * 9;
    for (let i = 1; i <= N; i++) {
      const t = i / N, u = 1 - t; const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      const f = Math.sin(t * Math.PI) * wob;
      const p = V(k[0] * a.p.x + k[1] * c1.x + k[2] * c2.x + k[3] * to.x + Math.sin(t * 7 + w1) * f,
        k[0] * a.p.y + k[1] * c1.y + k[2] * c2.y + k[3] * to.y + Math.sin(t * 5 + w2) * f * 0.5,
        k[0] * a.p.z + k[1] * c1.z + k[2] * c2.z + k[3] * to.z + Math.cos(t * 6 + w2) * f);
      prev = this.add(p, prev, norm(sub(p, this.n[prev].p)));
    }
    return prev;
  }
  // 从已有的枝上找一个最顺的点接过去
  reach(to, step, wob, minD = 0, steep = 1) {
    let best = 0, bs = 1e9;
    for (let i = 0; i < this.n.length; i++) {
      const q = this.n[i]; if (q.d < minD) continue; const v = sub(to, q.p), L = len(v); if (L < 0.01) continue;
      const along = (v.x * q.dir.x + v.y * q.dir.y + v.z * q.dir.z) / L;
      const s = L * (1 + 0.55 * (1 - along)) + Math.max(0, q.p.y - to.y + L * 0.25 * steep) * 1.4 + q.d * 0.18;
      if (s < bs) { bs = s; best = i; }
    }
    return this.line(best, to, step, wob);
  }
  radii(tip, pow, max) {
    const n = this.n; const acc = new Float64Array(n.length);
    for (let i = n.length - 1; i >= 0; i--) {
      const q = n[i]; if (acc[i] === 0) acc[i] = Math.pow(tip, pow); q.r = Math.pow(acc[i], 1 / pow); if (q.parent >= 0) { acc[q.parent] += acc[i]; n[q.parent].kids++; }
    }
    // 主干调到想要的粗细，越往外的枝条受影响越小
    const r0 = n[0].r, k = max / r0; for (const q of n) q.r = Math.max(tip * 0.7, q.r * (1 + (k - 1) * Math.min(1, (q.r / r0) * 1.6)));
  }
}

// 把骨架变成一根根圆管
function tubes(sk, out, lightOf, maxD, kind = 0, birth0 = 0, birthK = 1) {
  const n = sk.n; const kidsOf = n.map(() => []); n.forEach((q, i) => { if (q.parent >= 0) kidsOf[q.parent].push(i); });
  let frame = null;
  const ring = (q, dir, K, r, birth) => {
    // 圆环的朝向顺着上一环走，枝干转弯的地方才不会拧出一道折
    const h = frame || (Math.abs(dir.y) > 0.92 ? V(1, 0, 0) : V(0, 1, 0)); const k0 = h.x * dir.x + h.y * dir.y + h.z * dir.z; const t = norm(frame ? V(h.x - dir.x * k0, h.y - dir.y * k0, h.z - dir.z * k0) : cross(h, dir)), b = cross(dir, t); frame = t;
    const base = out.c.length / 3; const li = lightOf(q.p);
    for (let k = 0; k <= K; k++) {
      const a = (k / K) * TAU, c = Math.cos(a), s = Math.sin(a);
      out.c.push(q.p.x, q.p.y, q.p.z); out.n.push(t.x * c + b.x * s, t.y * c + b.y * s, t.z * c + b.z * s); out.i.push(r, birth, li, kind);
    }
    return base;
  };
  const walk = (i, startParent) => {
    // 一条链走到底，分叉处另起一条
    let chain = startParent >= 0 ? [startParent, i] : [i]; let cur = i;
    while (kidsOf[cur].length) {
      let bi = 0; kidsOf[cur].forEach((k, j) => { if (n[k].r > n[kidsOf[cur][bi]].r) bi = j; });
      const main = kidsOf[cur][bi]; kidsOf[cur].forEach((k) => { if (k !== main) pending.push([k, cur]); });
      chain.push(main); cur = main;
    }
    if (chain.length < 2) return;
    const rs = chain.map((id, j) => (j === 0 && startParent >= 0 ? n[chain[1]].r * 1.15 : n[id].r)); for (let q = 0; q < 6; q++) for (let j = 1; j < rs.length - 1; j++) rs[j] = (rs[j - 1] + rs[j] * 2 + rs[j + 1]) / 4;
    const r1 = n[chain[1]].r; const K = r1 > 0.35 ? 10 : r1 > 0.14 ? 6 : 4; let prev = -1; frame = null;
    chain.forEach((id, j) => {
      const q = n[id]; const nx = n[chain[Math.min(j + 1, chain.length - 1)]].p, pv = n[chain[Math.max(j - 1, 0)]].p; const dir = norm(sub(nx, pv));
      let r = rs[j]; if (j === chain.length - 1) r *= 0.35;
      if (kind === 0 && q.p.y < 1.6) r *= 1 + 0.75 * Math.pow(1 - Math.max(0, q.p.y) / 1.6, 2);
      const b = ring(q, dir, K, r, birth0 + birthK * (q.d / maxD));
      if (prev >= 0) for (let k = 0; k < K; k++) out.x.push(prev + k, prev + k + 1, b + k, b + k, prev + k + 1, b + k + 1);
      prev = b;
    });
  };
  const pending = [[0, -1]]; while (pending.length) { const [i, p] = pending.pop(); walk(i, p); }
}

// ---------- 光：在格子里存叶子有多密，朝太阳走几步看被挡了多少 ----------
class Density {
  constructor() { this.s = 0.62; this.N = 44; this.o = V(-13.6, -1, -13.6); this.g = new Float32Array(44 * 44 * 44); }
  idx(x, y, z) { const i = ((x - this.o.x) / this.s) | 0, j = ((y - this.o.y) / this.s) | 0, k = ((z - this.o.z) / this.s) | 0; return i < 0 || j < 0 || k < 0 || i >= 44 || j >= 44 || k >= 44 ? -1 : (i * 44 + j) * 44 + k; }
  add(p, w) { const i = this.idx(p.x, p.y, p.z); if (i >= 0) this.g[i] += w; }
  march(p, d, from, steps, st) { let s = 0; for (let i = 0; i < steps; i++) { const t = from + i * st; const k = this.idx(p.x + d.x * t, p.y + d.y * t, p.z + d.z * t); if (k >= 0) s += this.g[k]; } return s; }
}

const CROWNS = {
  // 樱：矮、宽，像一把撑开的伞，外圈微微垂下来
  cherry: (r) => {
    const c = [], a0 = r() * TAU; const ring = (n, R, y, rr, sy, j = 0.5) => { const p = r() * TAU; for (let i = 0; i < n; i++) { const a = p + (i / n) * TAU + (r() - 0.5) * 0.35, q = R * (0.9 + r() * 0.2); c.push({ p: V(Math.cos(a) * q, y + (r() - 0.5) * j * 2, Math.sin(a) * q), r: rr * (0.86 + r() * 0.28), sy }); } };
    ring(7, 6.2, 10.9, 2.15, 0.62, 0.55); ring(5, 3.9, 12.9, 2.5, 0.68); ring(3, 1.9, 14.8, 2.35, 0.68, 0.3); ring(4, 7.7, 9.3, 1.15, 0.72, 0.5);
    return { c, trunk: V(Math.cos(a0) * 0.7, 5.0, Math.sin(a0) * 0.7), max: 1.12, lobes: 11 };
  },
  // 樟：高大的夏树，层层叠叠的大绿云
  camphor: (r) => {
    const c = [], a0 = r() * TAU; const ring = (n, R, y, rr, sy, j = 0.5) => { const p = r() * TAU; for (let i = 0; i < n; i++) { const a = p + (i / n) * TAU + (r() - 0.5) * 0.4, q = R * (0.88 + r() * 0.24); c.push({ p: V(Math.cos(a) * q, y + (r() - 0.5) * j * 2, Math.sin(a) * q), r: rr * (0.86 + r() * 0.28), sy }); } };
    ring(6, 5.7, 9.9, 2.3, 0.74, 0.8); ring(6, 4.8, 12.6, 2.6, 0.78, 0.7); ring(4, 2.9, 15.4, 2.45, 0.8, 0.5); c.push({ p: V(Math.cos(a0) * 0.6, 17.5, Math.sin(a0) * 0.6), r: 2.2, sy: 0.85 });
    return { c, trunk: V(-Math.cos(a0) * 0.4, 6.2, -Math.sin(a0) * 0.4), max: 1.28, lobes: 11 };
  },
  // 枫：树干斜着分成两股，叶子一层层平铺，层和层之间透风
  maple: (r) => {
    const c = [], a0 = -0.6 + r() * 1.2 + Math.PI * 0.75; const pad = (a, R, y, rr) => c.push({ p: V(Math.cos(a) * R, y, Math.sin(a) * R), r: rr * (0.9 + r() * 0.2), sy: 0.46 });
    const L = [[6.6, 9.0, 2.4], [4.6, 11.0, 2.8], [2.4, 13.2, 2.8], [0.8, 15.4, 2.3]]; L.forEach(([R, y, rr], i) => { pad(a0 + (r() - 0.5) * 0.4, R, y, rr); pad(a0 + 0.95 + (r() - 0.5) * 0.5, R * 0.92, y + 0.7, rr * 0.88); if (i < 3) pad(a0 - 0.95 + (r() - 0.5) * 0.5, R * 0.95, y + 0.2, rr * 0.92); });
    const b = a0 + Math.PI; [[5.4, 10.8, 2.4], [3.6, 12.8, 2.5], [2.0, 14.7, 2.0]].forEach(([R, y, rr], i) => { pad(b + (r() - 0.5) * 0.5, R, y, rr); if (i < 2) { pad(b + 0.85, R * 0.95, y - 0.5, rr * 0.86); pad(b - 0.85, R * 0.95, y + 0.4, rr * 0.86); } }); c.push({ p: V(0, 16.6, 0), r: 1.8, sy: 0.55 });
    return { c, trunk: V(Math.cos(a0) * 1.2, 4.6, Math.sin(a0) * 1.2), max: 1.08, lobes: 10 };
  },
};

export function growTree(kind, seed, light, count) {
  const rand = rng((seed ^ 0x3c6ef372) >>> 0); const L = norm(V(...light));
  const sk = new Skeleton(rand); const leaves = []; const lamps = []; let H = 0, R = 0;
  if (kind === 'pine') {
    H = 17.2; sk.add(V(0, -0.3, 0), -1, V(0, 1, 0)); let top = sk.line(0, V(0.05, 16.4, 0), 0.6, 0.05); const trunkN = sk.n.length;
    const spine = sk.n.slice(0, trunkN).map((q, i) => i); const tiers = 13; const spr = [];
    for (let t = 0; t < tiers; t++) {
      const f = t / (tiers - 1); const y = 2.7 + Math.pow(f, 0.92) * 12.6; const Rb = 6.7 * Math.pow(1 - f, 0.82) + 0.55; const nb = Math.round(11 - f * 5); const p0 = rand() * TAU;
      let at = spine[0]; for (const i of spine) if (Math.abs(sk.n[i].p.y - y) < Math.abs(sk.n[at].p.y - y)) at = i;
      for (let b = 0; b < nb; b++) {
        const a = p0 + (b / nb) * TAU + (rand() - 0.5) * 0.3, q = Rb * (0.84 + rand() * 0.3), dir = V(Math.cos(a), 0, Math.sin(a)); const droop = 0.30 + 0.16 * (1 - f);
        const end = V(dir.x * q, y - q * droop + 0.2, dir.z * q); const e = sk.line(at, end, 0.9, 0.03, norm(V(dir.x, 0.18, dir.z))); const path = []; let c = e; while (c !== at && c >= 0) { path.push(sk.n[c].p); c = sk.n[c].parent; } path.reverse(); spr.push({ path, dir, q, f, y });
      }
    }
    R = 6.9; const wSum = spr.reduce((s, b) => s + b.q * b.q * 0.6 + b.q + 0.9, 0); const N = count;
    for (const b of spr) {
      const m = Math.round((N * (b.q * b.q * 0.6 + b.q + 0.9)) / wSum); const side = V(-b.dir.z, 0, b.dir.x);
      for (let i = 0; i < m; i++) {
        const t = Math.pow(rand(), 0.72); const g = t * (b.path.length - 1), gi = Math.min(b.path.length - 2, g | 0); const p = mix(b.path[gi], b.path[gi + 1], g - gi); const w = (1.08 * (1 - t * 0.82) + 0.14) * (0.5 + b.q * 0.13); const s = (rand() * 2 - 1); const u = Math.abs(s);
        const layer = rand(); p.x += side.x * s * w; p.z += side.z * s * w; p.y += 0.10 - u * u * w * 0.42 - layer * layer * 0.62; p.x += (rand() - 0.5) * 0.16; p.z += (rand() - 0.5) * 0.16;
        const n = norm(V(b.dir.x * 0.75 + side.x * s * 0.6, 0.95 - layer * 0.9, b.dir.z * 0.75 + side.z * s * 0.6)); const snow = layer < 0.34 && rand() < 0.66 - u * 0.3 ? 1 : 0; leaves.push({ p, n, tint: snow });
      }
      if (rand() < 0.86) { const e = b.path[b.path.length - 1]; lamps.push({ p: V(e.x * 1.03, e.y + 0.05, e.z * 1.03), k: rand() }); }
      if (b.q > 3.2 && rand() < 0.7) { const e = b.path[(b.path.length * 0.55) | 0]; lamps.push({ p: V(e.x + side.x * 0.5, e.y + 0.25, e.z + side.z * 0.5), k: rand() }); }
    }
    for (let i = 0; i < 260; i++) { const t = rand(), a = rand() * TAU, q = 0.6 * (1 - t); leaves.push({ p: V(Math.cos(a) * q, 14.9 + t * 1.7, Math.sin(a) * q), n: norm(V(Math.cos(a), 0.5, Math.sin(a))), tint: rand() < 0.4 ? 1 : 0 }); }
    sk.radii(0.035, 2.2, 0.62);
  } else {
    const C = CROWNS[kind](rand); const Z = 1.09; for (const c of C.c) { c.p = V(c.p.x * Z, c.p.y * Z - 0.3, c.p.z * Z); c.r *= Z; } const clumps = C.c.slice().sort((a, b) => len(sub(a.p, C.trunk)) - len(sub(b.p, C.trunk)));
    sk.add(V(0, -0.4, 0), -1, V(0, 1, 0)); sk.line(0, C.trunk, 0.5, kind === 'maple' ? 0.22 : 0.14, V((rand() - 0.5) * 0.3, 1, (rand() - 0.5) * 0.3));
    for (const c of clumps) sk.reach(V(c.p.x, c.p.y - c.r * c.sy * 0.35, c.p.z), 0.55, 0.16, C.trunk.y - 0.6);
    // 每团大叶簇外面再鼓起一圈小叶簇，像花椰菜，受光就有层次
    const lobes = []; let cy = 0; for (const c of clumps) cy += c.p.y / clumps.length; const crown = V(0, cy - 2.2, 0);
    for (const c of clumps) {
      const m = Math.round(C.lobes * (0.6 + c.r * 0.2)); const p0 = rand() * TAU;
      for (let i = 0; i < m; i++) { const u = 1 - (i + 0.5) / m * 1.55, a = p0 + i * 2.39996, s = Math.sqrt(Math.max(0, 1 - u * u)); const d = V(Math.cos(a) * s, u, Math.sin(a) * s); const q = c.r * (0.66 + rand() * 0.16); lobes.push({ c, p: V(c.p.x + d.x * q, c.p.y + d.y * q * c.sy, c.p.z + d.z * q), r: c.r * (0.40 + rand() * 0.16), sy: Math.min(1, c.sy + 0.16) }); }
      for (let i = 0; i < 3; i++) { const lb = lobes[lobes.length - 1 - ((rand() * m) | 0)]; sk.reach(V(lb.p.x, lb.p.y - 0.2, lb.p.z), 0.6, 0.08, C.trunk.y + 0.5); }
    }
    const area = lobes.reduce((s, l) => s + l.r * l.r, 0);
    for (const l of lobes) {
      const m = Math.round((count * 1.32 * l.r * l.r) / area);
      for (let i = 0; i < m; i++) {
        let u = 1 - rand() * 1.72; const a = rand() * TAU, s = Math.sqrt(Math.max(0, 1 - u * u)); const d = V(Math.cos(a) * s, u, Math.sin(a) * s); const q = l.r * (rand() < 0.10 ? 1.04 + rand() * 0.30 : 0.80 + rand() * 0.26); const p = V(l.p.x + d.x * q, l.p.y + d.y * q * l.sy, l.p.z + d.z * q);
        // 埋在别的大叶簇里头的看不见，省掉
        let hid = false; for (const c of clumps) { if (c === l.c) continue; const x = (p.x - c.p.x) / c.r, y = (p.y - c.p.y) / (c.r * c.sy), z = (p.z - c.p.z) / c.r; if (x * x + y * y + z * z < 0.42) { hid = true; break; } } if (hid) continue;
        const nc = norm(V(p.x - l.c.p.x, (p.y - l.c.p.y) / l.c.sy, p.z - l.c.p.z)), nr = norm(sub(p, crown)); const n = norm(V(d.x * 0.55 + nc.x * 0.45 + nr.x * 0.35, d.y * 0.55 + nc.y * 0.45 + nr.y * 0.35 + 0.05, d.z * 0.55 + nc.z * 0.45 + nr.z * 0.35));
        leaves.push({ p, n, tint: 0, lobe: l });
      }
      l.tint = rand();
    }
    for (const f of leaves) { const t = f.lobe.tint; f.tint = kind === 'cherry' ? (rand() < 0.16 ? 0.75 : 0) : kind === 'camphor' ? (t > 0.72 ? 0.42 : 0) * (0.4 + rand() * 0.9) : (t > 0.6 ? 0.62 : 0.06) * (0.3 + rand() * 0.9); f.tint = Math.min(1, f.tint); H = Math.max(H, f.p.y); R = Math.max(R, Math.hypot(f.p.x, f.p.z)); }
    sk.radii(kind === 'camphor' ? 0.055 : 0.05, 2.15, C.max);
  }
  // 打乱，机器慢时只画前面一部分也还是一整棵树
  for (let i = leaves.length - 1; i > 0; i--) { const j = (rand() * (i + 1)) | 0; [leaves[i], leaves[j]] = [leaves[j], leaves[i]]; }
  if (leaves.length > count) leaves.length = count;
  const den = new Density(); const w = 1300 / leaves.length; for (const f of leaves) den.add(f.p, w);
  const up = V(0, 1, 0), s1 = norm(V(0.8, 0.5, 0.3)), s2 = norm(V(-0.6, 0.5, 0.7)), s3 = norm(V(-0.2, 0.45, -0.9));
  for (const f of leaves) {
    const q = V(f.p.x + f.n.x * 0.5, f.p.y + f.n.y * 0.5, f.p.z + f.n.z * 0.5); f.sun = Math.exp(-den.march(q, L, 0.5, 14, 0.62) * 0.23);
    f.ao = Math.exp(-(den.march(q, up, 0.4, 6, 0.62) + den.march(q, s1, 0.4, 6, 0.62) + den.march(q, s2, 0.4, 6, 0.62) + den.march(q, s3, 0.4, 6, 0.62)) * 0.055);
  }
  // 地上的影子：把叶子沿着光投到地面，再糊开一点
  const S = 128, buf = new Float32Array(S * S), occ = new Float32Array(S * S);
  const put = (b, x, z, r, a) => { const cx = (x / 20 + 0.5) * S, cz = (z / 20 + 0.5) * S, rr = (r / 20) * S; for (let i = Math.max(0, Math.floor(cx - rr)); i <= Math.min(S - 1, cx + rr); i++) for (let k = Math.max(0, Math.floor(cz - rr)); k <= Math.min(S - 1, cz + rr); k++) { const d = Math.hypot(i + 0.5 - cx, k + 0.5 - cz) / rr; if (d < 1) b[k * S + i] += a * (1 - d * d); } };
  const slant = Math.max(0.55, L.y); for (const f of leaves) { const t = (f.p.y / slant) * 0.72; put(buf, f.p.x - L.x * t, f.p.z - L.z * t, 0.5, 0.22 * (12000 / leaves.length)); put(occ, f.p.x * 0.8, f.p.z * 0.8, 1.2, 0.016 * (12000 / leaves.length)); }
  for (const q of sk.n) { if (q.r > 0.1) { const t = (Math.max(0, q.p.y) / slant) * 0.72; put(buf, q.p.x - L.x * t, q.p.z - L.z * t, q.r * 1.4 + 0.15, 1.2); } if (q.p.y < 1.2) put(occ, q.p.x, q.p.z, 2.0, 0.55); }
  const shadow = new Uint8Array(S * S * 4); for (let i = 0; i < S * S; i++) { shadow[i * 4] = 255 * Math.exp(-buf[i] * 0.85); shadow[i * 4 + 1] = 255 * Math.exp(-occ[i] * 0.55); shadow[i * 4 + 3] = 255; }
  // 掉在地上的几片
  const lit = []; const nl = kind === 'pine' ? 0 : kind === 'camphor' ? 160 : 620;
  for (let i = 0; i < nl; i++) { const a = rand() * TAU, q = Math.min(9.6, Math.sqrt(rand()) * R * 1.12); const x = Math.cos(a) * q, z = Math.sin(a) * q; if (Math.max(Math.abs(x), Math.abs(z)) > 9.8) continue; lit.push({ p: V(x, 0.10 + rand() * 0.25, z), n: V(0, 1, 0), tint: rand() < 0.3 ? 0.5 : 0, sun: shadow[(((z / 20 + 0.5) * S) | 0) * S * 4 + (((x / 20 + 0.5) * S) | 0) * 4] / 255, ao: 1 }); }
  for (let i = 0; i < lit.length; i++) leaves[(i * 17 + 3) % leaves.length] = lit[i];
  const maxD = sk.n.reduce((m, q) => Math.max(m, q.d), 0); const wood = { c: [], n: [], i: [], x: [] };
  tubes(sk, wood, (p) => Math.exp(-den.march(p, L, 0.6, 14, 0.62) * 0.2), maxD);
  const N = leaves.length; const end = new Float32Array(N * 3), nrm = new Float32Array(N * 3), lt = new Float32Array(N * 4);
  leaves.forEach((f, i) => { end.set([f.p.x, f.p.y, f.p.z], i * 3); nrm.set([f.n.x, f.n.y, f.n.z], i * 3); lt.set([f.sun, f.ao, f.tint, 0], i * 4); });
  return { N, end, nrm, lt, wood, shadow, S, lamps, H: kind === 'pine' ? 17.4 : H, R };
}

export { Skeleton, tubes, V };
