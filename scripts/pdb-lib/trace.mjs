/**
 * scripts/pdb-lib/trace.mjs
 * Turn atoms into flat vector parts in the form kit/proteins.mjs draws: the surface each chain shows to the viewer, its outline,
 * and soft relief. The method follows scripts/protein-trace/trace.py. Units are angstroms, y points down, no packages needed.
 */
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
const rotate = (v, k, t) => { const c = Math.cos(t); const s = Math.sin(t); const x = cross(k, v); const d = dot(k, v) * (1 - c); return v.map((q, i) => q * c + x[i] * s + k[i] * d); };
const rad = (d) => (d * Math.PI) / 180;

/** Principal directions of a 3 x 3 covariance matrix, widest first (Jacobi rotations). */
function principal(xyz, o) {
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < xyz.length; i += 3) { const v = [xyz[i] - o[0], xyz[i + 1] - o[1], xyz[i + 2] - o[2]]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) A[a][b] += v[a] * v[b]; }
  let V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (let n = 0; n < 60; n++) {
    let [p, q] = [0, 1]; for (const [a, b] of [[0, 2], [1, 2]]) if (Math.abs(A[a][b]) > Math.abs(A[p][q])) [p, q] = [a, b];
    if (Math.abs(A[p][q]) < 1e-9 * (Math.abs(A[0][0]) + Math.abs(A[1][1]) + Math.abs(A[2][2]) + 1)) break;
    const t = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]); const c = Math.cos(t); const s = Math.sin(t);
    for (let k = 0; k < 3; k++) { const [x, y] = [A[k][p], A[k][q]]; A[k][p] = c * x - s * y; A[k][q] = s * x + c * y; }
    for (let k = 0; k < 3; k++) { const [x, y] = [A[p][k], A[q][k]]; A[p][k] = c * x - s * y; A[q][k] = s * x + c * y; }
    for (let k = 0; k < 3; k++) { const [x, y] = [V[k][p], V[k][q]]; V[k][p] = c * x - s * y; V[k][q] = s * x + c * y; }
  }
  return [0, 1, 2].sort((a, b) => A[b][b] - A[a][a]).map((j) => { const v = [V[0][j], V[1][j], V[2][j]]; const big = v.reduce((m, x) => (Math.abs(x) > Math.abs(m) ? x : m), 0); return big < 0 ? v.map((x) => -x) : v; });
}

/** Six ways to look at a structure. Each is [right, up, toward the viewer], always right-handed, so nothing is mirrored. */
export function views(s) {
  const n = s.xyz.length / 3; const o = [0, 0, 0]; for (let i = 0; i < s.xyz.length; i++) o[i % 3] += s.xyz[i] / n;
  if (s.half) {
    // a membrane protein stays upright; it only turns about the membrane normal
    const up = [0, 0, 1]; let best = 0; let wide = -1;
    for (let t = 0; t < 180; t += 5) { const r = rotate([1, 0, 0], up, rad(t)); let a = Infinity; let b = -Infinity; for (let i = 0; i < s.xyz.length; i += 3) { const p = s.xyz[i] * r[0] + s.xyz[i + 1] * r[1]; if (p < a) a = p; if (p > b) b = p; } if (b - a > wide) { wide = b - a; best = t; } }
    return { origin: [o[0], o[1], 0], list: [0, 180, 60, 120, 240, 300].map((t) => { const r = rotate([1, 0, 0], up, rad(best + t)); return { label: t ? `turned ${t}°` : 'widest side', basis: [r, up, cross(r, up)] }; }) };
  }
  const [r, u] = principal(s.xyz, o); const f = cross(r, u); const neg = (v) => v.map((x) => -x);
  return { origin: o, list: [['widest side', r, u], ['back', neg(r), u], ['right side', neg(f), u], ['left side', f, u], ['from above', r, neg(f)], ['from below', r, f]].map(([label, a, b]) => ({ label, basis: [a, b, cross(a, b)] })) };
}
export function turned([r, u, f], { turn = 0, tilt = 0, roll = 0 } = {}) {
  let b = [r, u, f];
  if (turn) b = b.map((v) => rotate(v, b[1], rad(turn)));
  if (tilt) { const k = b[0]; b = b.map((v) => rotate(v, k, rad(tilt))); }
  if (roll) { const k = b[2]; b = b.map((v) => rotate(v, k, rad(roll))); }
  return b.map(unit);
}

/** Gaussian blur of a w x h grid, edges repeated. */
function blur(src, w, h, sigma) {
  if (sigma < 0.3) return Float32Array.from(src);
  const R = Math.ceil(sigma * 3); const k = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * sigma * sigma))); const sum = k.reduce((a, b) => a + b, 0); const K = Float32Array.from(k, (v) => v / sum);
  const mid = new Float32Array(w * h); const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = 0; for (let i = -R; i <= R; i++) { const q = x + i; v += src[y * w + (q < 0 ? 0 : q >= w ? w - 1 : q)] * K[i + R]; } mid[y * w + x] = v; }
  for (let y = 0; y < h; y++) for (let i = -R; i <= R; i++) { const q = y + i; const row = (q < 0 ? 0 : q >= h ? h - 1 : q) * w; const g = K[i + R]; for (let x = 0; x < w; x++) out[y * w + x] += mid[row + x] * g; }
  return out;
}
/** Closed contour lines of a grid at a level (marching squares, with an empty border so every line closes). */
function contours(F, w, h, level) {
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? -1e3 : F[y * w + x]) - level; const W = w + 2;
  const next = new Map(); const spot = new Map(); const link = (a, b) => { (next.get(a) ?? next.set(a, []).get(a)).push(b); (next.get(b) ?? next.set(b, []).get(b)).push(a); };
  const cut = (x0, y0, x1, y1, across) => { const a = at(x0, y0); const b = at(x1, y1); const key = ((y0 + 1) * W + x0 + 1) * 2 + (across ? 0 : 1); if (!spot.has(key)) { const t = Math.min(1, Math.max(0, a / (a - b))); const inside = (v, n) => v >= 0 && v < n; const u = inside(x0, w) && inside(y0, h) && inside(x1, w) && inside(y1, h) ? t : 0.5; spot.set(key, [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u]); } return key; };
  for (let y = -1; y < h; y++) for (let x = -1; x < w; x++) {
    const a = at(x, y) > 0; const b = at(x + 1, y) > 0; const c = at(x + 1, y + 1) > 0; const d = at(x, y + 1) > 0; const n = a + b + c + d; if (!n || n === 4) continue;
    const T = () => cut(x, y, x + 1, y, true); const B = () => cut(x, y + 1, x + 1, y + 1, true); const L = () => cut(x, y, x, y + 1, false); const R = () => cut(x + 1, y, x + 1, y + 1, false);
    if (a === c && b === d) { if (a) { link(T(), R()); link(L(), B()); } else { link(T(), L()); link(R(), B()); } } else { const e = []; if (a !== b) e.push(T()); if (b !== c) e.push(R()); if (c !== d) e.push(B()); if (d !== a) e.push(L()); link(e[0], e[1]); }
  }
  const done = new Set(); const loops = [];
  for (const s of next.keys()) { if (done.has(s)) continue; const loop = []; let q = s; while (q !== undefined) { done.add(q); loop.push(spot.get(q)); q = next.get(q).find((v) => !done.has(v)); } if (loop.length > 3) loops.push(loop); }
  return loops;
}
/** Keep only the points that matter for a closed line (Douglas-Peucker from its two farthest points). */
function simplify(p, tol) {
  let far = 0; let m = -1; p.forEach((q, i) => { const d = (q[0] - p[0][0]) ** 2 + (q[1] - p[0][1]) ** 2; if (d > m) { m = d; far = i; } });
  const ring = [...p, p[0]]; const keep = new Set([0, far]); const work = [[0, far], [far, p.length]];
  while (work.length) { const [a, b] = work.pop(); const [A, B] = [ring[a], ring[b]]; const dx = B[0] - A[0]; const dy = B[1] - A[1]; const l = Math.hypot(dx, dy); let best = tol; let k = -1; for (let i = a + 1; i < b; i++) { const d = l ? Math.abs(dx * (ring[i][1] - A[1]) - dy * (ring[i][0] - A[0])) / l : Math.hypot(ring[i][0] - A[0], ring[i][1] - A[1]); if (d > best) { best = d; k = i; } } if (k > 0) { keep.add(k); work.push([a, k], [k, b]); } }
  return [...keep].sort((a, b) => a - b).filter((i) => i < p.length).map((i) => p[i]);
}
const num = (v) => { const s = (Math.round(v * 10) / 10).toString(); return s === '-0' ? '0' : s; };
function curve(p) {
  const n = p.length; let d = `M${num(p[0][0])} ${num(p[0][1])}`;
  for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n]; const b = p[i]; const c = p[(i + 1) % n]; const e = p[(i + 2) % n]; d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(num).join(' ')}`; }
  return `${d}Z`;
}

/** group: part number per atom. detail above 1 keeps finer shape, below 1 is smoother. */
export function trace(s, group, count, [r, u, f], origin, { detail = 1 } = {}) {
  const n = s.xyz.length / 3; const P = new Float32Array(n * 3); const lo = [Infinity, Infinity]; const hi = [-Infinity, -Infinity];
  for (let i = 0; i < n; i++) { const v = [s.xyz[i * 3] - origin[0], s.xyz[i * 3 + 1] - origin[1], s.xyz[i * 3 + 2] - origin[2]]; const x = dot(v, r); const y = -dot(v, u); P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = dot(v, f); lo[0] = Math.min(lo[0], x); hi[0] = Math.max(hi[0], x); lo[1] = Math.min(lo[1], y); hi[1] = Math.max(hi[1], y); }
  // large complexes are drawn more simply and small ones more finely, so a ribosome and a hormone both read clearly
  const span = Math.max(hi[0] - lo[0], hi[1] - lo[1]); const k = Math.max(1, span / 260) * Math.min(1, Math.max(0.5, span / 75)) / detail; const g = 0.75 * Math.max(1, k * Math.min(1, detail)); const ball = span < 75 ? 2.6 : 3.2; const pad = 14 * Math.max(1, k);
  const x0 = lo[0] - pad; const y0 = lo[1] - pad; const w = Math.ceil((hi[0] + pad - x0) / g); const h = Math.ceil((hi[1] + pad - y0) / g);
  const Z = new Float32Array(w * h).fill(-1e9); const who = new Int32Array(w * h).fill(-1); const disc = []; const R = Math.floor(ball / g) + 1;
  for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) if ((a * a + b * b) * g * g <= ball * ball) disc.push([a, b]);
  for (let i = 0; i < n; i++) { const cx = Math.floor((P[i * 3] - x0) / g); const cy = Math.floor((P[i * 3 + 1] - y0) / g); const z = P[i * 3 + 2]; for (const [a, b] of disc) { const q = (cy + b) * w + cx + a; if (z > Z[q]) { Z[q] = z; who[q] = group[i]; } } }
  const draw = (F, level, area, tol = 0.9 * k) => contours(F, w, h, level).map((l) => l.map(([x, y]) => [x * g + x0, y * g + y0])).map((l) => [Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, l]).filter(([a]) => a >= area).sort((a, b) => b[0] - a[0]).map(([, l]) => simplify(l, tol)).filter((l) => l.length >= 4).map(curve).join('');
  const smooth = 3.8 * k; const ok = Float32Array.from(who, (v) => (v >= 0 ? 1 : 0)); const body = blur(ok, w, h, smooth / g / 1.6);
  const win = new Int32Array(w * h).fill(-1); const top = new Float32Array(w * h); const seen = [...new Set(who)].filter((v) => v >= 0).sort((a, b) => a - b);
  for (const i of seen) { const F = blur(Float32Array.from(who, (v) => (v === i ? 1 : 0)), w, h, smooth / g); for (let q = 0; q < F.length; q++) if (body[q] >= 0.5 && F[q] > top[q]) { top[q] = F[q]; win[q] = i; } }
  // small islands join whichever neighbour they touch most
  const island = 420 * k * k;
  for (let pass = 0; pass < 2; pass++) {
    const mark = new Uint8Array(w * h);
    for (let q = 0; q < win.length; q++) {
      if (win[q] < 0 || mark[q]) continue; const i = win[q]; const cells = [q]; mark[q] = 1; const near = new Map();
      for (let j = 0; j < cells.length; j++) { const c = cells[j]; const x = c % w; for (const t of [x ? c - 1 : -1, x < w - 1 ? c + 1 : -1, c - w, c + w]) { if (t < 0 || t >= win.length || win[t] < 0) continue; if (win[t] === i) { if (!mark[t]) { mark[t] = 1; cells.push(t); } } else near.set(win[t], (near.get(win[t]) ?? 0) + 1); } }
      if (cells.length * g * g < island && near.size) { const to = [...near].sort((a, b) => b[1] - a[1])[0][0]; for (const c of cells) win[c] = to; }
    }
  }
  const parts = {}; for (let i = 0; i < count; i++) { if (!win.includes(i)) continue; const d = draw(blur(Float32Array.from(win, (v) => (v === i ? 1 : 0)), w, h, (1.1 * k) / g), 0.5, 60 * k * k); if (d) parts[i] = d; }
  // relief: where the surface stands out from, or sinks below, its surroundings
  const z = Float32Array.from(Z, (v, q) => (ok[q] ? v : 0)); const level = (sg) => { const a = blur(z, w, h, sg / g); const b = blur(ok, w, h, sg / g); return a.map((v, q) => v / Math.max(b[q], 0.05)); };
  const s1 = level(2.6 * k); const s2 = level(13 * k); const rise = blur(s1.map((v, q) => (body[q] > 0.75 ? v - s2[q] : -9)), w, h, (1.2 * k) / g); const sink = s1.map((v, q) => (body[q] > 0.5 ? s2[q] - v : -9));
  const belt = [Infinity, -Infinity]; for (let y = 0; y < h; y++) { if (Math.abs(y * g + y0) >= 19) continue; for (let x = 0; x < w; x++) if (body[y * w + x] >= 0.5) { belt[0] = Math.min(belt[0], x * g + x0); belt[1] = Math.max(belt[1], x * g + x0); } }
  const r1 = (v) => Math.round(v * 10) / 10;
  return { belt: Number.isFinite(belt[0]) ? belt.map(r1) : [0, 0], outline: draw(body, 0.5, 60 * k * k), parts, relief: draw(rise, 2.6 * Math.sqrt(k), 45 * k * k), shade: draw(sink, 4.2 * Math.sqrt(k), 45 * k * k), box: [lo[0] - ball, lo[1] - ball, hi[0] + ball, hi[1] + ball].map(r1) };
}
