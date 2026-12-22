// 浮在云上的那块地：上面一层草皮，往下是一块块暖色的土，夹着灰石头，最后收成一个尖，
// 垂着细根。右前方的土墙上用浅色小石块拼着署名 Kɪɴɢ。
import { rng } from './qr.js?v=1797906407';
import { Skeleton, tubes, V } from './tree.js?v=1797906407';

const SIG = {
  K: ['1...1', '1..1.', '1.1..', '11...', '1.1..', '1..1.', '1...1'],
  I: ['111', '.1.', '.1.', '.1.', '111'], N: ['1..1', '11.1', '1.11', '1..1', '1..1'], G: ['.111', '1...', '1.11', '1..1', '.111'],
};
const GRASS = 0, DIRT = 1, STONE = 2, MARK = 3;

export function buildIsland(seed = 20261222) {
  const rand = rng(seed); const W = 20, hw = 10; const list = []; const p1 = rand() * 6, p2 = rand() * 6;
  const wav = (x, z) => Math.sin(x * 0.55 + p1) * 0.6 + Math.sin(z * 0.7 + p2) * 0.6 + Math.sin((x + z) * 0.9 + p1) * 0.45;
  const dep = []; let maxD = 0; const tx = 0.6, tz = 0.4;
  for (let i = 0; i < W; i++) { dep.push([]); for (let k = 0; k < W; k++) {
    const x = i - hw + 0.5, z = k - hw + 0.5; const cheb = Math.max(Math.abs(x - tx * 0.3), Math.abs(z - tz * 0.3)) / hw, eu = Math.hypot(x - tx, z - tz) / (hw * 1.22); const r = Math.min(1, cheb * 0.6 + eu * 0.4);
    let d = 3.6 + (1 - r) * 15.5 + wav(x, z) * 0.75 + (rand() - 0.5) * 1.5; if (r > 0.93) d -= rand() * 1.1; d = Math.max(2, Math.round(d)); dep[i].push(d); maxD = Math.max(maxD, d);
  } }
  const px = 0.30, word = ['K', 'I', 'N', 'G']; let cols = -1; for (const ch of word) cols += SIG[ch][0].length + 1;
  const sz0 = 7.6, sTop = -1.42, zA = sz0 - cols * px - 0.35, zB = sz0 + 0.35, yA = sTop - 7 * px - 0.3;
  for (let k = 0; k < W; k++) { const z = k - hw + 0.5; if (z > zA - 0.6 && z < zB + 0.6) dep[W - 1][k] = Math.max(dep[W - 1][k], 5); }
  const D = (i, k) => (i < 0 || k < 0 || i >= W || k >= W ? 0 : dep[i][k]);
  const used = new Set(); const id = (i, t, k) => i * 4096 + t * 64 + k;
  const stoneAt = (x, t, z) => Math.sin(x * 0.62 + t * 0.5 + p1 * 2) + Math.sin(z * 0.66 - t * 0.42 + p2 * 2) + Math.sin((x - z) * 0.4 + t * 0.8);
  for (let t = 0; t < maxD; t++) for (let i = 0; i < W; i++) for (let k = 0; k < W; k++) {
    const d = dep[i][k]; if (t >= d || used.has(id(i, t, k))) continue;
    const open = [D(i - 1, k) <= t, D(i + 1, k) <= t, D(i, k - 1) <= t, D(i, k + 1) <= t, t === d - 1]; if (!open.some(Boolean)) continue;
    const x = i - hw + 0.5, z = k - hw + 0.5, f = t / maxD; const sig = i === W - 1 && z > zA - 0.5 && z < zB + 0.5 && t < 4;
    let kind = t === 0 ? GRASS : stoneAt(x, t, z) * 0.55 + f * 3.2 > 1.75 ? STONE : DIRT; if (sig && t > 0) kind = DIRT;
    // 相邻的格子并成长一点的砖，大小不一才像堆出来的
    let lx = 1, lz = 1; if (t > 0 && !sig) { if ((open[2] || open[3]) && i + 1 < W && rand() < 0.42 && D(i + 1, k) > t && !used.has(id(i + 1, t, k)) && !(i + 1 === W - 1 && z > zA - 1 && t < 4)) lx = 2; else if ((open[0] || open[1]) && k + 1 < W && rand() < 0.42 && D(i, k + 1) > t && !used.has(id(i, t, k + 1))) lz = 2; }
    for (let a = 0; a < lx; a++) for (let b = 0; b < lz; b++) used.add(id(i + a, t, k + b));
    const cx = x + (lx - 1) / 2, cz = z + (lz - 1) / 2; let ox = 0, oz = 0; const amp = sig ? 0 : t === 0 ? 0.05 : kind === STONE ? 0.62 : 0.44; const out = (rand() - 0.35) * amp;
    if (open[0]) ox -= out; if (open[1]) ox += out; if (open[2]) oz -= out; if (open[3]) oz += out;
    const nb = open.slice(0, 4).filter(Boolean).length; const under = Math.max(0, 1 - (D(i - 1, k) > t ? 0.16 : 0) - (D(i + 1, k) > t ? 0.16 : 0) - (D(i, k - 1) > t ? 0.16 : 0) - (D(i, k + 1) > t ? 0.16 : 0));
    const lip = t === 0 ? 1 : t === 1 ? 0.62 : t === 2 ? 0.84 : 1; const j = 1 + (kind === STONE ? rand() * 0.10 : 0.0);
    if (t === 0) { // 草皮：盖在边上，往下垂得参差不齐
      if (nb) list.push([x + ox, -0.48, z + oz, 1.02, 0.9, 1.02, GRASS, rand(), 1, 0]); const side = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      side.forEach(([sx, sz], q) => { if (!open[q]) return; for (let h = 0; h < 3; h++) { const L = 0.45 + rand() * rand() * 1.9; const o = -0.34 + h * 0.33; list.push([x + sx * 0.53 + (sx ? 0 : o), -L / 2 - 0.02, z + sz * 0.53 + (sz ? 0 : o), sx ? 0.13 : 0.34, L, sz ? 0.13 : 0.34, GRASS, rand() * 0.8, 1, 0]); } });
    } else list.push([cx + ox, -t - 0.5 + (sig ? 0 : (rand() - 0.5) * 0.16), cz + oz, lx * j + 0.03, 1.04 + (sig ? 0 : rand() * 0.14), lz * j + 0.03, kind, rand(), (0.35 + 0.65 * under) * lip, f]);
  }
  // 凸出来的几块大石头
  const wall = (tMin, tMax) => { for (let q = 0; q < 50; q++) { const a = rand() * 6.283, dx = Math.cos(a), dz = Math.sin(a), t = tMin + rand() * (tMax - tMin); let p = 0; while (p < 15 && D(Math.floor(dx * p + hw), Math.floor(dz * p + hw)) > t) p += 0.2; if (p < 2 || p > 14.5) continue; const x = dx * p, z = dz * p; if (x > 9 && z > zA - 1.2 && z < zB + 1.2 && t < 5.5) continue; return { x, y: -t, z, dx, dz, t }; } return null; };
  for (let q = 0; q < 13; q++) { const s = wall(3, maxD * 0.72); if (!s) continue; const a = 1.0 + rand() * 0.75; list.push([s.x - s.dx * 0.1, s.y, s.z - s.dz * 0.1, a, a * (0.8 + rand() * 0.3), a, STONE, 0.45 + rand() * 0.55, 1, s.t / maxD]); if (rand() < 0.55) list.push([s.x - s.dx * 0.1, s.y + a * 0.5, s.z - s.dz * 0.1, a * 0.86, 0.14, a * 0.86, GRASS, rand(), 1, 0]); }
  // 署名
  let col = 0; for (const ch of word) { const g = SIG[ch], h = g.length, w = g[0].length; for (let r = 0; r < h; r++) for (let q = 0; q < w; q++) if (g[r][q] === '1') list.push([10.04, sTop - (7 - h + r + 0.5) * px, sz0 - (col + q + 0.5) * px, 0.16, px * 0.93, px * 0.93, MARK, rand(), 1, 0]); col += w + 1; }
  // 垂下来的根
  const wood = { c: [], n: [], i: [], x: [] };
  for (let q = 0; q < 17; q++) { const s = q < 13 ? wall(0.8, 5.5) : { x: tx + (rand() - 0.5) * 3, z: tz + (rand() - 0.5) * 3, dx: 0, dz: 0, y: 0 }; if (!s) continue; if (q >= 13) s.y = -D(Math.floor(s.x + hw), Math.floor(s.z + hw)) + 0.5; const sk = new Skeleton(rand); sk.add(V(s.x - s.dx * 0.5, s.y, s.z - s.dz * 0.5), -1, V(s.dx, -0.2, s.dz)); const L = 1.6 + rand() * 3.4; sk.line(0, V(s.x + s.dx * 0.35, s.y - L, s.z + s.dz * 0.35), 0.45, 0.16); sk.radii(0.055 + rand() * 0.03, 2, 0.13); const off = wood.c.length / 3; const o = { c: [], n: [], i: [], x: [] }; tubes(sk, o, () => 1, L * 1.3, 1, 0.45, 0.4); wood.c.push(...o.c); wood.n.push(...o.n); wood.i.push(...o.i); for (const v of o.x) wood.x.push(v + off); }
  return { list, wood, depth: maxD };
}
