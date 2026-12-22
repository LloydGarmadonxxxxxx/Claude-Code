// 长好一棵树以后，把画面要用的数据都排好：每片叶子从码上哪一小格起飞、草和花种在哪、灯挂在哪。
// 全部在后台线程里算，画面不用等。
import { rng } from './qr.js?v=1797906407';
import { growTree } from './tree.js?v=1797906407';

const TAU = Math.PI * 2;
export function prepare({ kind, light, seed, n, bits, count }) {
  const t = growTree(kind, seed, light, count); const N = t.N; const cells = n + 8, cs = 20 / cells;
  const on = (r, c) => bits[r * n + c] === 1; const eye = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  // 按绕树干的角度配对，飞起来不会互相穿来穿去
  const dark = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (on(r, c)) dark.push([(c + 4.5) * cs - 10, (r + 4.5) * cs - 10, eye(r, c) ? 1 : 0]);
  const gs = Math.max(1, Math.ceil(Math.sqrt(N / dark.length))), M = gs * gs * dark.length; const rand = rng(seed ^ 0x5bd1e995);
  const S = new Float32Array(N * 3), key = new Float32Array(N), kend = new Float32Array(N);
  for (let i = 0; i < N; i++) { const q = i < M ? i : (rand() * M) | 0, d = dark[q % dark.length], k = (q / dark.length) | 0; const x = d[0] + ((k % gs) + 0.5 - gs / 2) * cs / gs, z = d[1] + (((k / gs) | 0) + 0.5 - gs / 2) * cs / gs; S[i * 3] = x; S[i * 3 + 1] = z; S[i * 3 + 2] = d[2]; key[i] = Math.atan2(z, x); kend[i] = Math.atan2(t.end[i * 3 + 2], t.end[i * 3]); }
  const order = (k) => Uint32Array.from({ length: N }, (_, i) => i).sort((a, b) => k[a] - k[b]); const si = order(key), ei = order(kend);
  const start = new Float32Array(N * 3), rnd = new Float32Array(N * 4); for (let i = 0; i < N; i++) { const e = ei[i], s = si[i]; start[e * 3] = S[s * 3]; start[e * 3 + 1] = S[s * 3 + 1]; start[e * 3 + 2] = S[s * 3 + 2]; for (let k = 0; k < 4; k++) rnd[e * 4 + k] = rand(); }
  const g = plant(n, on, t.shadow, seed);
  const L = t.lamps, lamps = new Float32Array(L.length * 4); L.forEach((l, i) => lamps.set([l.p.x, l.p.y, l.p.z, l.k], i * 4));
  const w = t.wood; const wood = { c: new Float32Array(w.c), n: new Float32Array(w.n), i: new Float32Array(w.i), x: new Uint32Array(w.x) };
  return { N, end: t.end, nrm: t.nrm, lt: t.lt, shadow: t.shadow, S: t.S, H: t.H, R: t.R, start, rnd, sub: cs / gs * 1.02, wood, lamps, ...g };
}
export const buffers = (d) => [d.end, d.nrm, d.lt, d.shadow, d.start, d.rnd, d.wood.c, d.wood.n, d.wood.i, d.wood.x, d.lamps, d.gA, d.gB, d.fA, d.fB].map((a) => a.buffer);

// 深色格子上的草长得密一点、高一点，草地里还看得出码的影子
function plant(n, dark, shadow, seed) {
  const rand = rng(seed ^ 0x77aa1); const cells = n + 8; const N = 8600; const A = new Float32Array(N * 4), B = new Float32Array(N * 4); const sh = (x, z) => shadow[(Math.min(127, ((z / 20 + 0.5) * 128) | 0) * 128 + Math.min(127, ((x / 20 + 0.5) * 128) | 0)) * 4] / 255; const p1 = rand() * 9; const cl = (v) => Math.max(-9.9, Math.min(9.9, v));
  const patch = (x, z) => 0.5 + 0.25 * Math.sin(x * 0.9 + p1 + Math.sin(z * 0.7)) + 0.25 * Math.sin(z * 1.1 - p1 + Math.sin(x * 0.6));
  // 边上的草和里面的草混着排，少画一部分时也还是均匀的
  for (let j = 0; j < N; j++) {
    let x, z, edge = 0, h; if (j % 23 < 4) { const s = (rand() * 4) | 0, u = rand() * 20 - 10, v = 9.75 + rand() * 0.35; x = s < 2 ? u : s === 2 ? v : -v; z = s === 0 ? v : s === 1 ? -v : u; edge = 1; h = 0.45 + rand() * 0.65; }
    else for (let k = 0; k < 5; k++) { x = rand() * 19.6 - 9.8; z = rand() * 19.6 - 9.8; const c = Math.floor((x / 20 + 0.5) * cells) - 4, r = Math.floor((z / 20 + 0.5) * cells) - 4; const o = c >= 0 && r >= 0 && c < n && r < n && dark(r, c); const w = (o ? 0.95 : 0.22) * (0.35 + 0.65 * patch(x, z)); h = (o ? 0.42 : 0.24) + rand() * 0.34 * patch(x, z) + (rand() < 0.03 ? 0.4 : 0); if (rand() < w && Math.hypot(x, z) > 0.7) break; }
    A.set([x, z, h, rand() * TAU], j * 4); B.set([rand(), sh(cl(x), cl(z)), edge, patch(x, z) * 0.8 + rand() * 0.3], j * 4);
  }
  const F = 210, a = new Float32Array(F * 4), b = new Float32Array(F * 4); let cx = 0, cz = 0, ck = 0;
  for (let i = 0; i < F; i++) { if (i % 10 === 0) { const s = (rand() * 4) | 0, u = rand() * 18 - 9, v = 7.4 + rand() * 2.0; cx = s < 2 ? u : s === 2 ? v : -v; cz = s === 0 ? v : s === 1 ? -v : u; ck = rand(); } const x = Math.max(-9.6, Math.min(9.6, cx + (rand() - 0.5) * 2.3)), z = Math.max(-9.6, Math.min(9.6, cz + (rand() - 0.5) * 2.3)); a.set([x, z, 0.45 + rand() * 0.75, rand() * TAU], i * 4); b.set([rand(), rand() < 0.75 ? ck : rand(), sh(x, z), 0], i * 4); }
  return { gA: A, gB: B, fA: a, fB: b };
}
