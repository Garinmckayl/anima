/**
 * kit/icons/soft-anatomy.mjs: softly shaded drawings, registered in index.mjs (NEW_ICONS).
 * Organs and the skeleton, lit from the upper left. Original drawings; anatomy is simplified and not to scale.
 */
import { tube, tree, smooth, spline, studio, lighter, darker, mix, art, form } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
const open = (pts, step = 2) => poly(spline(pts, step));
const line = (d, c, w, op = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` stroke-opacity="${op}"` : ''}/>`;
/** A groove: a dark line with a pale edge just below and right of it, so it reads as cut in. */
const groove = (pts, c, w = 1.4, op = 0.55) => { const d = open(pts); return `<g transform="translate(0.9 0.8)">${line(d, lighter(c, 0.55), w * 0.8, op * 0.8)}</g>${line(d, darker(c, 0.42), w, op)}`; };
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const about = (pts, cx, cy, kx, ky = kx) => pts.map(([x, y]) => [cx + (x - cx) * kx, cy + (y - cy) * ky]);
const turn = (pts, deg, cx, cy) => { const a = (deg * Math.PI) / 180; const c = Math.cos(a); const s = Math.sin(a); return pts.map(([x, y, ...r]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c, ...r]); };
/** Points spaced evenly along a smooth curve. */
const along = (pts, n) => {
  const c = spline(pts, 0.8); const d = [0]; for (let i = 1; i < c.length; i += 1) d.push(d[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]));
  return Array.from({ length: n }, (_, k) => { const L = (d[d.length - 1] * k) / (n - 1); let i = 1; while (i < d.length - 1 && d[i] < L) i += 1; const t = (L - d[i - 1]) / (d[i] - d[i - 1] || 1); return lerp(c[i - 1], c[i], t); });
};
/** Normal at each point of a sampled curve. */
const normals = (c) => c.map((p, i) => { const a = c[Math.max(0, i - 1)]; const b = c[Math.min(c.length - 1, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
/** The open, cut end of a tube: an ellipse across the tube showing its lumen. */
const cutEnd = (x, y, r, deg, c) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})"><ellipse rx="${f1(r)}" ry="${f1(r * 0.38)}" fill="${lighter(c, 0.25)}" stroke="${darker(c, 0.5)}" stroke-width="1.1"/><ellipse rx="${f1(r * 0.62)}" ry="${f1(r * 0.22)}" fill="${darker(c, 0.55)}"/></g>`;
/** A clipPath and a group drawn inside it. */
const clipped = (id, d, body) => `<clipPath id="soft-${id}"><path d="${d}"/></clipPath><g clip-path="url(#soft-${id})">${body}</g>`;
const area = (pts) => pts.reduce((a, [x, y], i) => { const [p, q] = pts[(i + 1) % pts.length]; return a + x * q - p * y; }, 0);
/** A closed smooth outline turning the opposite way to the given points, so it cuts a hole in a path drawn before it. */
const hole = (pts, cw) => { const p = (area(pts) > 0) === cw ? pts : pts.slice().reverse(); return smooth(p); };
const oval = (cx, cy, rx, ry, k = 14) => Array.from({ length: k }, (_, i) => [cx + rx * Math.cos((i / k) * 2 * Math.PI), cy + ry * Math.sin((i / k) * 2 * Math.PI)]);

/* ---------- stomach ---------- */
export function stomach() {
  const s = studio('an-st'); const c = '#e5928b'; const mucosa = '#d8707a'; const oc = '#dc8e86'; const dc = '#e6a07f';
  const outline = [[118, 66], [132, 58], [144, 42], [168, 28], [196, 34], [214, 60], [218, 100], [210, 142], [192, 176], [162, 198], [124, 207], [92, 202], [72, 190], [60, 176], [56, 162], [64, 151], [82, 151], [100, 150], [114, 140], [121, 118], [120, 90]];
  const oes = tube([[104, 10, 24], [108, 34, 24], [116, 54, 25], [127, 72, 26]], 24, oc, { cap: false, layers: 12 }) + cutEnd(104, 10, 12, -4, oc);
  const duoPts = [[64, 162, 22], [44, 162, 22], [28, 176, 22], [22, 200, 22], [34, 222, 22], [58, 232, 21], [84, 230, 21]];
  const duo = tube(duoPts, 22, dc, { cap: false, layers: 12 }) + cutEnd(86, 230, 10.5, 88, dc);
  const L0 = along([[133, 74], [131, 102], [128, 130], [117, 154], [96, 163], [72, 165]], 24);
  const G0 = along([[186, 50], [201, 90], [200, 134], [182, 170], [152, 187], [112, 191], [80, 178]], 24);
  // the window into the lumen leaves a broad band of outer wall all round
  const L = L0.map((p, i) => lerp(p, G0[i], 0.14 - i * 0.002)); const G = G0.map((p, i) => lerp(p, L0[i], i < 3 ? 0.24 - i * 0.04 : 0.13));
  const win = smooth([...L.filter((_, i) => i % 3 === 0), L[L.length - 1], ...G.slice().reverse().filter((_, i) => i % 3 === 0)]);
  const rugae = [0.16, 0.36, 0.56, 0.76].map((f, j) => groove(L.map((p, i) => { const q = lerp(p, G[i], f); return [q[0] + 2.2 * Math.sin(i * 1.3 + j), q[1] + 2.2 * Math.cos(i * 1.1 + j * 2)]; }), mucosa, 2.2, 0.6)).join('');
  const window = `<path d="${win}" fill="none" stroke="${lighter(c, 0.45)}" stroke-width="6"/><path d="${win}" fill="${s.radial([[0, lighter(mucosa, 0.25)], [0.6, mucosa], [1, darker(mucosa, 0.25)]], { cx: 0.4, cy: 0.3, r: 0.8 })}" stroke="${darker(mucosa, 0.45)}" stroke-width="1"/>${clipped('an-st-w', win, rugae)}`;
  const pylorus = line('M64 152Q68 162 64 172', darker(c, 0.45), 2.2, 0.7);
  return art(240, 244, s, `${oes}${duo}${form('an-st', smooth(outline), c, { depth: 12, sw: 1.4, extra: window })}${pylorus}`);
}

/* ---------- intestines ---------- */
export function intestines() {
  const s = studio('an-in'); const colon = '#d99d78'; const small = '#ee9e98';
  // large intestine with haustra: the width swells and pinches along its length
  const path = [[48, 214], [44, 190], [40, 150], [38, 104], [44, 64], [62, 42], [94, 50], [124, 62], [156, 52], [186, 34], [210, 38], [214, 64], [210, 112], [208, 160], [204, 184], [184, 200], [160, 202], [142, 194], [128, 202], [124, 222], [124, 240]];
  const c = along(path, 150); const nn = normals(c); let acc = 0;
  const W = (i, t) => (i < 12 ? 32 - i * 0.5 : i > 132 ? 20 : 26) * t;
  const pts = c.map((p, i) => { if (i) acc += Math.hypot(p[0] - c[i - 1][0], p[1] - c[i - 1][1]); const k = i > 132 ? 1 : 0.84 + 0.16 * Math.abs(Math.sin((acc / 13) * Math.PI)); return [p[0], p[1], W(i, k)]; });
  acc = 0; const creases = [];
  c.forEach((p, i) => { if (i) acc += Math.hypot(p[0] - c[i - 1][0], p[1] - c[i - 1][1]); if (i > 3 && i < 130 && Math.abs(((acc / 13) % 1)) < 0.08 && (!creases.length || i - creases[creases.length - 1] > 2)) creases.push(i); });
  const crease = creases.map((i) => { const [x, y] = c[i]; const [nx, ny] = nn[i]; const r = W(i, 0.84) / 2 - 1.5; const a = [x + nx * r, y + ny * r]; const b = [x - nx * r, y - ny * r]; const m = [x + 2.2 * ny, y - 2.2 * nx]; return `M${f1(a[0])} ${f1(a[1])}Q${f1(m[0])} ${f1(m[1])} ${f1(b[0])} ${f1(b[1])}`; }).join('');
  const large = tube(pts.filter((_, i) => i % 2 === 0 || i === pts.length - 1), 26, colon, { layers: 11, cap: false }) + line(crease, darker(colon, 0.4), 1.3, 0.55) + cutEnd(124, 240, 10, 0, colon);
  const cecumBottom = s.ball(47, 214, 16, 11, colon, { shine: 0.3 });
  const appendix = tube([[52, 222], [60, 230], [62, 240], [55, 245]], 7, colon, { layers: 6 });
  const ileum = [[150, 78], [178, 86], [181, 104], [161, 110], [150, 96], [128, 90], [104, 92], [84, 89], [69, 103], [80, 121], [103, 115], [119, 128], [142, 119], [166, 123], [182, 140], [177, 160], [157, 153], [139, 140], [118, 147], [96, 138], [74, 143], [66, 162], [84, 171], [104, 160], [124, 171], [146, 167], [166, 180], [172, 197], [150, 199], [128, 190], [110, 195], [90, 190], [72, 184], [56, 178]];
  const smallGut = tube(ileum, 15, small, { layers: 10 });
  return art(240, 250, s, `${appendix}${cecumBottom}${large}${smallGut}`);
}

/* ---------- bladder ---------- */
export function bladder() {
  const s = studio('an-bl'); const c = '#e3a08e'; const ur = '#e9cf9c'; const mucosa = '#efaea2';
  const outline = [[110, 38], [148, 46], [180, 74], [190, 116], [180, 156], [152, 184], [124, 196], [110, 198], [96, 196], [68, 184], [40, 156], [30, 116], [40, 74], [72, 46]];
  const ureters = [-1, 1].map((e) => tube([[110 + e * 74, 4], [110 + e * 84, 44], [110 + e * 92, 96], [110 + e * 86, 140], [110 + e * 62, 166]], 10, ur, { layers: 8 }) + cutEnd(110 + e * 74, 4, 5, e * -12, ur)).join('');
  const urethra = tube([[110, 190, 16], [110, 214, 13], [110, 236, 12]], 13, '#e7b0a0', { cap: false, layers: 9 }) + cutEnd(110, 236, 6, 0, '#e7b0a0');
  const inner = about(outline, 110, 130, 0.72, 0.74);
  const win = smooth(inner);
  const muscle = [0.86, 0.93].map((k, i) => line(open(about(outline, 110, 122, k, k).slice(i ? 2 : 9, i ? 7 : 14)), darker(c, 0.25), 1.2, 0.35) + line(open(about(outline, 110, 122, k + 0.02, k + 0.02).slice(i ? 10 : 1, i ? 14 : 6)), darker(c, 0.25), 1.2, 0.35)).join('');
  const folds = [[[60, 92], [84, 84], [104, 96], [128, 86], [158, 92]], [[54, 116], [80, 112], [102, 122], [132, 112], [164, 118]], [[62, 140], [76, 136], [88, 142]], [[132, 142], [146, 136], [158, 142]], [[78, 66], [104, 70], [130, 64], [146, 70]]].map((p) => groove(p, mucosa, 2, 0.5)).join('');
  const trigone = `<path d="M85 146Q110 140 135 146Q125 160 112 172Q108 172 85 146Z" fill="${lighter(mucosa, 0.32)}" stroke="${darker(mucosa, 0.2)}" stroke-width="0.8" stroke-opacity="0.6"/>`;
  const orifice = (x, y, rx, ry, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${darker(mucosa, 0.6)}" stroke="${lighter(mucosa, 0.4)}" stroke-width="1"/>`;
  const window = `${muscle}<path d="${win}" fill="none" stroke="${lighter(c, 0.45)}" stroke-width="6"/><path d="${win}" fill="${s.radial([[0, lighter(mucosa, 0.3)], [0.6, mucosa], [1, darker(mucosa, 0.22)]], { cx: 0.42, cy: 0.3, r: 0.8 })}" stroke="${darker(mucosa, 0.45)}" stroke-width="1"/>${clipped('an-bl-w', win, folds + trigone + orifice(86, 146, 3.4, 1.9, -25) + orifice(134, 146, 3.4, 1.9, 25) + orifice(110.5, 170, 3.8, 3.2))}`;
  return art(220, 240, s, `${ureters}${urethra}${form('an-bl', smooth(outline), c, { depth: 12, sw: 1.4, extra: window })}`);
}

/* ---------- spleen ---------- */
export function spleen() {
  const s = studio('an-sp'); const c = '#9a4c62';
  // visceral surface, long axis tilted; notches on the upper (anterior) border, hilum on the concave side
  const raw = [[100, 10], [134, 18], [158, 44], [168, 86], [164, 128], [148, 166], [120, 192], [90, 198], [72, 188], [78, 172], [70, 162], [84, 146], [88, 128], [80, 118], [90, 104], [90, 82], [82, 72], [88, 56], [82, 34]];
  const R = (p) => turn(p, -32, 120, 104); const out = R(raw);
  const hilum = R([[100, 64], [98, 104], [102, 140]]);
  const fold = groove(R([[96, 54], [94, 104], [98, 150]]), c, 2.2, 0.5);
  const art_ = tree(([[[8, 110, 9], [50, 108, 8], [80, 104, 7], [100, 102, 5]], [[80, 104, 6], [92, 84, 5], [100, 70, 4]], [[80, 104, 6], [92, 124, 5], [102, 138, 4]]]).map(R), '#d8423e', { layers: 7, edge: 0.8 });
  const vein = tree(([[[8, 132, 11], [50, 130, 10], [82, 124, 8], [100, 120, 5.5]], [[82, 124, 7], [94, 140, 5.5], [104, 152, 4.5]], [[82, 124, 7], [96, 96, 5], [100, 86, 4.5]]]).map(R), '#4a6fae', { layers: 7, edge: 0.8 });
  return art(230, 230, s, `<g transform="translate(-2 14)">${form('an-sp', smooth(out), c, { depth: 13, sw: 1.4, light: 1.4, extra: fold })}${vein.all}${art_.all}</g>`);
}

/* ---------- thyroid ---------- */
export function thyroid() {
  const s = studio('an-th'); const c = '#c45a5c'; const cart = '#e8e0cf'; const memb = '#e1a99e';
  const trachea = `<rect x="90" y="112" width="40" height="128" fill="${s.linear([[0, darker(memb, 0.2)], [0.3, lighter(memb, 0.2)], [1, darker(memb, 0.3)]], [0, 0, 1, 0])}" stroke="${darker(memb, 0.5)}" stroke-width="1.1"/>` +
    Array.from({ length: 9 }, (_, i) => { const y = 124 + i * 13.2; return `<path d="M89 ${y}Q110 ${y + 4} 131 ${y}V${y + 8}Q110 ${y + 12} 89 ${y + 8}Z" fill="${s.linear([[0, darker(cart, 0.12)], [0.3, lighter(cart, 0.5)], [1, darker(cart, 0.3)]], [0, 0, 1, 0])}" stroke="${darker(cart, 0.5)}" stroke-width="1"/>`; }).join('');
  const cricoid = `<path d="M86 104Q110 108 134 104V117Q110 121 86 117Z" fill="${s.linear([[0, darker(cart, 0.12)], [0.3, lighter(cart, 0.5)], [1, darker(cart, 0.3)]], [0, 0, 1, 0])}" stroke="${darker(cart, 0.5)}" stroke-width="1.1"/>`;
  const shield = smooth([[110, 58], [118, 44], [136, 38], [162, 42], [164, 58], [156, 80], [144, 96], [128, 100], [110, 102], [92, 100], [76, 96], [64, 80], [56, 58], [58, 42], [84, 38], [102, 44]]);
  const larynx = form('an-th-c', shield, cart, { depth: 8, sw: 1.2, extra: `<path d="M110 50L110 104L170 104L170 30Z" fill="${darker(cart, 0.3)}" fill-opacity="0.14"/>${line('M110 58L110 100', darker(cart, 0.3), 1.2, 0.5)}` });
  const hyoid = tube([[62, 22], [78, 28], [110, 30], [142, 28], [158, 22]], 8, cart, { layers: 8 });
  const memHy = `<path d="M70 28Q110 34 150 28L156 44Q110 36 64 44Z" fill="${lighter(memb, 0.2)}" stroke="${darker(memb, 0.35)}" stroke-width="0.9"/>`;
  const half = [[110, 152], [126, 147], [131, 124], [136, 102], [142, 88], [153, 96], [163, 120], [169, 150], [167, 180], [157, 202], [142, 208], [130, 200], [124, 182], [110, 180]];
  const gland = [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [220 - x, y])];
  const lobules = [[148, 130], [156, 160], [146, 186], [138, 150], [72, 130], [64, 160], [74, 186], [82, 150], [110, 166], [100, 162], [120, 162]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.6" transform="rotate(${i * 40} ${x} ${y})" fill="none" stroke="${darker(c, 0.35)}" stroke-width="0.8" stroke-opacity="0.4"/>`).join('');
  return art(220, 240, s, `${trachea}${cricoid}${memHy}${hyoid}${larynx}${form('an-th', smooth(gland), c, { depth: 10, sw: 1.3, extra: lobules })}`);
}

/* ---------- adrenal gland on a kidney ---------- */
export function adrenalGland() {
  const s = studio('an-ad'); const kid = mix('#c06b62', '#cfc3bd', 0.3); const ctx = '#e6b13e'; const ret = '#b8743a'; const med = '#a8504a';
  const kidney = [[98, 100], [132, 104], [156, 126], [164, 160], [156, 186], [144, 194], [142, 210], [152, 226], [158, 254], [144, 282], [110, 296], [76, 288], [56, 258], [50, 214], [58, 162], [74, 120]];
  const vessels = tube([[150, 200], [180, 196], [214, 192]], 12, '#4a6fae', { cap: false, layers: 7 }) + tube([[148, 188], [180, 182], [214, 178]], 9, '#d8423e', { cap: false, layers: 7 }) + tube([[146, 214], [162, 236], [168, 270], [168, 306]], 8, '#e9cf9c', { cap: false, layers: 7 });
  // a flattened, lumpy cap on the upper pole, reaching down the medial border; its medial edge is sliced to show cortex round a thin medulla
  const gland = [[58, 126], [62, 110], [72, 96], [82, 84], [90, 68], [100, 56], [112, 52], [122, 60], [132, 70], [146, 80], [160, 92], [168, 108], [171, 126], [168, 144], [161, 152], [156, 134], [146, 120], [128, 110], [104, 105], [82, 112], [68, 122]];
  const face = [[113, 52], [123, 60], [133, 70], [147, 80], [161, 92], [169, 108], [172, 126], [169, 144], [161, 153], [152, 132], [138, 110], [124, 88], [113, 66]];
  const ret_ = [[121, 63], [136, 78], [154, 96], [163, 116], [165, 136], [159, 140], [150, 118], [134, 96], [120, 74]];
  const core = [[123, 68], [138, 84], [154, 102], [161, 122], [161, 134], [156, 132], [150, 114], [136, 94], [122, 74]];
  const section = `<path d="${smooth(face)}" fill="${s.linear([[0, lighter(ctx, 0.5)], [1, lighter(ctx, 0.15)]], [0, 0, 1, 1])}" stroke="${darker(ctx, 0.5)}" stroke-width="1.2"/><path d="${smooth(ret_)}" fill="${ret}" fill-opacity="0.8"/><path d="${smooth(core)}" fill="${s.linear([[0, lighter(med, 0.2)], [1, med]], [0, 0, 1, 1])}" stroke="${darker(med, 0.35)}" stroke-width="0.7"/>`;
  const bumps = groove([[70, 114], [80, 100], [92, 86]], ctx, 1.4, 0.45) + groove([[90, 108], [98, 90], [106, 64]], ctx, 1.4, 0.4);
  return art(230, 310, s, `${vessels}${form('an-ad-k', smooth(kidney), kid, { depth: 14, sw: 1.3 })}${form('an-ad', smooth(gland), ctx, { depth: 9, sw: 1.3, extra: bumps })}${section}`);
}

/* ---------- long bone ---------- */
export function bone() {
  const s = studio('an-bo'); const ivory = '#efe4cb'; const red = '#d27f6c'; const yellow = '#efc663'; const cart = '#cfe1e8'; const peri = '#d9827c';
  // femur-like, cut lengthwise: head and neck at the upper left, greater trochanter upper right, two condyles below
  const outline = [[78, 30], [90, 40], [100, 50], [108, 46], [118, 36], [131, 34], [140, 44], [141, 62], [132, 92], [127, 120], [126, 190], [130, 220], [146, 246], [160, 266], [163, 288], [150, 302], [132, 300], [120, 288], [110, 284], [100, 288], [90, 299], [72, 302], [56, 292], [54, 270], [66, 248], [84, 224], [92, 196], [94, 130], [92, 116], [86, 106], [86, 98], [80, 84], [70, 70], [63.8, 65.7], [54.3, 65.3], [45.9, 60.9], [40.1, 53.3], [38, 44], [40.1, 34.7], [45.9, 27.1], [54.3, 22.7], [63.8, 22.3], [71.7, 25.3]];
  const top = [[76, 35], [89, 46], [100, 56], [110, 52], [119, 42], [130, 40], [135, 48], [135, 64], [126, 92], [119, 112], [112, 118], [103, 118], [99, 108], [92, 98], [82, 84], [70, 68], [63.1, 61.7], [55.3, 61.4], [48.4, 57.8], [43.7, 51.6], [42, 44], [43.7, 36.4], [48.4, 30.2], [55.3, 26.6], [63.1, 26.3], [69.5, 28.7]];
  const bottom = [[104, 220], [118, 220], [128, 236], [144, 254], [156, 272], [157, 288], [148, 296], [133, 294], [122, 283], [110, 278], [98, 283], [88, 294], [73, 297], [61, 289], [60, 272], [72, 254], [88, 236], [98, 226]];
  const cavity = smooth([[104, 110], [114, 110], [118, 140], [118, 190], [115, 224], [104, 224], [100, 190], [100, 140]]);
  // trabecular lattice: struts between jittered grid points
  let lattice = '';
  const G = 8; const J = (i, j) => [i * G + 2.6 * Math.sin(i * 2.3 + j * 1.7), j * G + 2.6 * Math.cos(i * 1.9 + j * 2.9)];
  for (let i = 3; i < 22; i += 1) for (let j = 0; j < 39; j += 1) { const a = J(i, j); for (const [di, dj] of [[1, 0], [0, 1], [1, 1]]) { if ((i * 7 + j * 3 + di * 5 + dj) % 3 === 0) continue; const b = J(i + di, j + dj); lattice += `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`; } }
  const sponge = (id, pts) => { const d = smooth(pts); return `<path d="${d}" fill="${s.radial([[0, lighter(red, 0.3)], [1, red]], { cx: 0.4, cy: 0.35, r: 0.8 })}"/>${clipped(id, d, line(lattice, lighter(ivory, 0.3), 1.9) + line(lattice, darker(ivory, 0.25), 0.5, 0.5))}<path d="${d}" fill="none" stroke="${darker(red, 0.35)}" stroke-width="0.9" stroke-opacity="0.6"/>`; };
  const marrow = `<path d="${cavity}" fill="${s.linear([[0, darker(yellow, 0.12)], [0.35, lighter(yellow, 0.35)], [1, darker(yellow, 0.2)]], [0, 0, 1, 0])}" stroke="${darker(yellow, 0.45)}" stroke-width="1"/>` + [[106, 128], [110, 150], [105, 172], [111, 196], [108, 212]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${lighter(yellow, 0.6)}"/>`).join('');
  // compact bone: fine lamellae running along the shaft walls
  const lamellae = line([95.5, 97.5, 120.5, 123].map((x) => `M${x} 124V214`).join(''), darker(ivory, 0.3), 0.7, 0.5);
  const epiphysis = line(open([[76, 30], [68, 46], [64, 64]]), lighter(ivory, 0.4), 2.2, 0.9) + line(open([[66, 262], [110, 254], [152, 262]]), lighter(ivory, 0.4), 2.2, 0.9);
  const caps = line(open([[39.6, 55.8], [36.6, 46], [37.9, 36], [43.4, 27.4], [52, 21.9], [62, 20.6], [71.8, 23.6], [76.6, 27.4]]), cart, 4.4) + line(open([[56, 282], [60, 296], [74, 303], [90, 299], [100, 289]]), cart, 4.4) + line(open([[120, 289], [132, 301], [150, 303], [162, 290]]), cart, 4.4);
  const periosteum = line(open([[141, 66], [132, 92], [127.5, 120], [127.5, 190], [131, 220], [140, 236]]), peri, 2.6) + line(open([[92.5, 120], [93, 150]]), peri, 2.6) + line(open([[93, 182], [91, 200], [85, 222]]), peri, 2.6) + `<path d="M93 150C84 152 76 160 72 172C80 170 87 174 93 182Z" fill="${s.linear([[0, lighter(peri, 0.3)], [1, darker(peri, 0.1)]])}" stroke="${darker(peri, 0.45)}" stroke-width="1"/>`;
  return art(200, 316, s, `<g transform="translate(0 2)">${form('an-bo', smooth(outline), ivory, { depth: 8, sw: 1.3, extra: lamellae + sponge('an-bo-t', top) + sponge('an-bo-b', bottom) + marrow + epiphysis })}${caps}${periosteum}</g>`);
}

/* ---------- skeleton ---------- */
// Landmarks of the library's standing figure (soft-human.mjs, sex 'n', adult): stands on y = 400, centred on x = 0, head 0 to 60.
export function skeleton() {
  const s = studio('an-sk'); const B = '#efe5cd'; const back = mix(B, '#b9ad9c', 0.32); const cart = '#d5dfe3';
  const bt = (pts, w, c = B, o = {}) => tube(pts, w, c, { layers: 7, edge: 0.8, ...o });
  const both = (fn) => fn(-1) + fn(1);
  const W = (y) => { const T = [[80, 13], [90, 21], [104, 26.5], [120, 29], [140, 30], [158, 29], [172, 26.5]]; for (let i = 1; i < T.length; i += 1) if (y <= T[i][0]) return T[i - 1][1] + ((T[i][1] - T[i - 1][1]) * (y - T[i - 1][0])) / (T[i][0] - T[i - 1][0]); return 26; };
  const ribs = Array.from({ length: 10 }, (_, i) => { const k = i + 1; const yl = 84 + i * 7.1; const xl = W(yl + 6); const xc = k === 1 ? 10 : Math.max(9, xl * (0.5 + i * 0.025)); return { k, yl, xl, xc, yc: yl + 12 + i * 0.7, ys: 86 + Math.min(i, 6) * 7.2 }; });
  const posterior = both((e) => ribs.map(({ yl, xl }) => bt([[e * 4, yl - 5], [e * (xl * 0.55), yl - 6], [e * (xl - 1.5), yl + 1]], 3.2, back, { cap: false })).join('') + [[150, 24], [156, 19]].map(([y, x]) => bt([[e * 4, y], [e * x * 0.6, y + 1], [e * x, y + 5]], 3, back)).join(''));
  const scapula = both((e) => form(`an-sk-sc${e}`, smooth([[e * 19, 80], [e * 36, 80], [e * 34, 92], [e * 28, 120], [e * 22, 104]].map(([x, y]) => [x, y])), back, { depth: 4, sw: 0.9 }));
  const thoracic = Array.from({ length: 12 }, (_, i) => { const y = 76 + i * 5.4; return `<rect x="-4" y="${f1(y)}" width="8" height="4.4" rx="1.6" fill="${back}" stroke="${darker(back, 0.5)}" stroke-width="0.7"/>`; }).join('');
  const lumbar = Array.from({ length: 5 }, (_, i) => { const y = 142 + i * 9.6; const w = 13 + i * 0.6; return bt([[-w / 2 - 4, y + 4], [w / 2 + 4, y + 4]], 2.4, back, { cap: true }) + `<rect x="${f1(-w / 2)}" y="${f1(y)}" width="${f1(w)}" height="8" rx="3" fill="${s.linear([[0, lighter(B, 0.3)], [1, darker(B, 0.18)]], [0, 0, 1, 1])}" stroke="${darker(B, 0.5)}" stroke-width="0.9"/>`; }).join('');
  const sacrum = form('an-sk-sa', smooth([[-12, 188], [12, 188], [9, 206], [3, 218], [0, 222], [-3, 218], [-9, 206]]), back, { depth: 4, sw: 0.9, extra: [196, 203, 210].map((y) => `<circle cx="-4.6" cy="${y}" r="1.2" fill="${darker(back, 0.45)}"/><circle cx="4.6" cy="${y}" r="1.2" fill="${darker(back, 0.45)}"/>`).join('') });
  const hip = (e) => { const P = (pts) => pts.map(([x, y]) => [e * x, y]); const outer = P([[8, 188], [14, 178], [24, 173], [32, 175], [36, 183], [35, 192], [31, 199], [30, 206], [31, 214], [27, 222], [22, 227], [13, 226], [5, 222], [2, 218], [2, 211], [8, 208], [17, 204], [13, 197], [10, 192]]); const foramen = P([[9, 213], [15, 210], [19, 214], [17, 220], [11, 221], [7, 218]]); const fossa = P([[14, 182], [24, 178], [31, 182], [30, 193], [20, 198], [13, 195]]); const d = smooth(outer) + hole(foramen, area(outer) > 0); return form(`an-sk-h${e}`, d, B, { depth: 4, sw: 1, extra: `<path d="${smooth(fossa)}" fill="${darker(B, 0.2)}" fill-opacity="0.35"/>` }); };
  const femur = (e) => bt([[e * 22, 211], [e * 31, 219]], 6) + s.ball(e * 33, 217, 4.2, 5.4, B, { sw: 0.9 }) + bt([[e * 31, 221, 7.5], [e * 27, 250, 6.6], [e * 21, 280, 6.6], [e * 17, 293, 8]], 7) + s.ball(e * 25.5, 229, 2.4, 2.4, B, { sw: 0.8 }) + s.ball(e * 15.5, 297, 8.6, 5, B, { sw: 0.9 }) + s.ball(e * 15.5, 296, 4.2, 5.2, lighter(B, 0.1), { sw: 0.9 });
  const leg = (e) => bt([[e * 21, 308], [e * 20.5, 340], [e * 19, 377]], 3) + s.ball(e * 21, 308, 2.8, 2.6, B, { sw: 0.8 }) + s.ball(e * 19, 379, 2.6, 3, B, { sw: 0.8 }) + bt([[e * 14.5, 307, 7.5], [e * 13.5, 340, 6], [e * 12, 372, 6.5]], 6) + s.ball(e * 15, 305.5, 8.4, 3.6, B, { sw: 0.9 }) + s.ball(e * 9.2, 376, 2.6, 3.2, B, { sw: 0.8 });
  const foot = (e) => s.ball(e * 13.5, 384, 6.4, 4.4, B, { sw: 0.8 }) + [[8, 6.5], [10.8, 10], [13.4, 13.2], [16, 16.4], [18.4, 19.4]].map(([a, b], i) => bt([[e * a, 387], [e * b, 393], [e * (b - (i ? 0 : 0.6)), 398.5]], i ? 2.1 : 2.8)).join('');
  const arm = (e) => bt([[e * 34, 86, 7.5], [e * 38.5, 112, 6], [e * 43, 140, 6], [e * 46, 158, 7.5]], 6) + s.ball(e * 33.5, 85, 6, 6, B, { sw: 0.9 }) + s.ball(e * 47, 163, 7.6, 4.2, B, { sw: 0.9 }) +
    bt([[e * 44, 167], [e * 48, 193], [e * 51.5, 218]], 3.6) + bt([[e * 50, 167, 3.6], [e * 54.5, 193, 4], [e * 58, 217, 5.4]], 4) +
    s.ball(e * 54.5, 225, 5.6, 4.6, B, { sw: 0.8 }) +
    [[52.5, 56], [55, 58.6], [57.5, 61], [60, 63]].map(([a, b]) => bt([[e * a, 230], [e * (a + b) / 2, 242]], 2.4) + bt([[e * ((a + b) / 2 + 0.2), 245], [e * b, 252]], 2.1) + bt([[e * b, 254.5], [e * (b - 0.5), 259.5]], 1.9)).join('') + bt([[e * 51, 229], [e * 49, 238]], 2.5) + bt([[e * 48.6, 241], [e * 48, 247]], 2.1);
  const anterior = both((e) => ribs.map(({ k, yl, xl, xc, yc, ys }, i) => { const bony = bt([[e * (xl - 2), yl - 1], [e * (xl + 0.3), yl + 5], [e * (xl * 0.8), yl + 12.5], [e * xc, yc]], k === 1 ? 4 : 3.4); const to = k <= 7 ? [e * 4.5, ys] : [e * ribs[i - 1].xc * 0.85, ribs[i - 1].yc + 3 + (k - 7)]; return bt([[e * xc, yc], [e * (xc + to[0] * e) / 2 * 1, (yc + to[1]) / 2 + 1.5], to], 2.6, cart, { cap: false }) + bony; }).join(''));
  const sternum = form('an-sk-st', smooth([[0, 80], [6.5, 81.5], [7, 88], [4.6, 93], [4.6, 128], [2, 134], [0, 141], [-2, 134], [-4.6, 128], [-4.6, 93], [-7, 88], [-6.5, 81.5]]), B, { depth: 3, sw: 0.9 });
  const clavicle = both((e) => bt([[e * 5, 80], [e * 14, 78.6], [e * 24, 80.4], [e * 34, 77.5]], 4.2));
  const neck = [62, 66.4, 70.8].map((y) => `<rect x="-4.5" y="${y}" width="9" height="3.6" rx="1.4" fill="${back}" stroke="${darker(back, 0.5)}" stroke-width="0.7"/>`).join('');
  const mandible = form('an-sk-md', smooth([[-15, 42], [-14.5, 52], [-9, 58.5], [0, 61], [9, 58.5], [14.5, 52], [15, 42], [8, 49], [0, 50.5], [-8, 49]]), B, { depth: 3, sw: 1 });
  const teeth = `<rect x="-7.5" y="45.5" width="15" height="5.4" rx="2" fill="${lighter(B, 0.35)}" stroke="${darker(B, 0.45)}" stroke-width="0.7"/>${line([-5, -2.5, 0, 2.5, 5].map((x) => `M${x} 45.8V50.6`).join(''), darker(B, 0.4), 0.5)}${line('M-7.4 48.2H7.4', darker(B, 0.4), 0.5)}`;
  const skullD = smooth([[0, 1], [12, 3.5], [18.5, 14], [20, 28], [18.4, 37], [15.5, 42], [11, 45.6], [0, 46.5], [-11, 45.6], [-15.5, 42], [-18.4, 37], [-20, 28], [-18.5, 14], [-12, 3.5]]);
  const sockets = [-1, 1].map((e) => `<path d="${smooth(oval(e * 7.4, 30.5, 5.3, 4.6, 10).map(([x, y]) => [x, y - (Math.abs(x - e * 7.4) < 1 ? 0 : 0)]))}" fill="${s.radial([[0, '#4a3b38'], [1, '#7a6458']], { cx: 0.55, cy: 0.6, r: 0.7 })}" stroke="${darker(B, 0.5)}" stroke-width="0.8"/>`).join('') + `<path d="M0 35.5C-2.6 37.5 -3.4 41 -2 43.2H2C3.4 41 2.6 37.5 0 35.5Z" fill="#5a4844" stroke="${darker(B, 0.5)}" stroke-width="0.6"/>`;
  const skull = mandible + form('an-sk-sk', skullD, B, { depth: 5, sw: 1.1, extra: groove([[-14, 37], [-9, 38.5], [-5, 37]], B, 0.8, 0.5) + groove([[14, 37], [9, 38.5], [5, 37]], B, 0.8, 0.5) }) + sockets + teeth;
  return art(160, 412, s, `<g transform="translate(80 6)">${scapula}${posterior}${thoracic}${sacrum}${both(femur)}${both(hip)}${lumbar}${anterior}${sternum}${clavicle}${neck}${skull}${both(arm)}${both(leg)}${both(foot)}</g>`);
}

/* ---------- lymph node ---------- */
export function lymphNode() {
  const s = studio('an-ln'); const cap = '#e3ab98'; const cortex = '#efc7b6'; const foll = '#8e72b4'; const lymph = '#9cc483'; const med = '#d98c86';
  const outline = [[100, 30], [142, 32], [172, 50], [186, 76], [178, 94], [170, 104], [178, 116], [186, 136], [172, 160], [142, 176], [100, 178], [60, 168], [34, 140], [28, 104], [34, 68], [60, 40]];
  const inner = about(outline, 108, 104, 0.9, 0.88);
  const ring = along([[164, 60], [132, 46], [100, 44], [70, 52], [50, 74], [42, 104], [50, 134], [70, 154], [100, 164], [132, 160], [162, 148]], 9);
  const follicles = ring.map(([x, y], i) => s.ball(x, y, 13, 11, foll, { rot: i * 20, sw: 0.9, shine: 0.3 }) + s.ball(x + 1, y + 1, 6, 5, '#d9cbea', { rot: i * 20, sw: 0.5, shade: 0.1 })).join('');
  const cords = tree([[[178, 104, 14], [150, 104, 12], [122, 104, 8], [96, 100, 6], [80, 96, 4]], [[150, 104, 9], [126, 86, 7], [108, 74, 5]], [[150, 104, 9], [126, 124, 7], [106, 136, 5]], [[130, 104, 7], [112, 116, 5], [92, 122, 4]], [[130, 104, 7], [112, 90, 5], [90, 82, 4]]], med, { layers: 7, edge: 0.7 });
  const section = `<path d="${smooth(inner)}" fill="${s.radial([[0, lighter(cortex, 0.35)], [0.7, cortex], [1, darker(cortex, 0.12)]], { cx: 0.45, cy: 0.4, r: 0.7 })}" stroke="${lighter(cap, 0.4)}" stroke-width="2.5"/>${cords.all}${follicles}`;
  const afferent = [[[10, 34], [28, 46], [44, 58]], [[4, 112], [18, 108], [32, 106]], [[24, 190], [36, 172], [50, 160]], [[100, 2], [100, 16], [100, 32]], [[118, 206], [114, 192], [110, 178]]];
  const valves = (pts) => { const [a, b] = pts; return s.ball((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 5, 5, lymph, { sw: 0.8 }); };
  const aff = afferent.map((p) => tube(p, 7, lymph, { layers: 6 }) + valves(p)).join('');
  const hilum = tube([[176, 104], [204, 106], [234, 112]], 11, lymph, { layers: 7, cap: false }) + cutEnd(234, 112, 5.5, 0, lymph) + tube([[176, 92], [204, 88], [234, 84]], 7, '#d8423e', { layers: 6, cap: false }) + tube([[178, 118], [204, 126], [234, 132]], 8, '#4a6fae', { layers: 6, cap: false });
  return art(240, 210, s, `${aff}${hilum}${form('an-ln', smooth(outline), cap, { depth: 9, sw: 1.3, extra: section })}`);
}

/* ---------- hypothalamus and pituitary ---------- */
// Brain cut in the midline, front to the left. The pituitary is drawn a little large so it stays readable.
export function hypothalamusPituitary() {
  const s = studio('an-hp'); const ctx = '#e2bcb6'; const white = '#f3e7dd'; const thal = '#d6a39c'; const hyp = '#e3874e'; const ant = '#d45d68'; const post = '#efc48e'; const boneC = '#e6dac0';
  const cerebrum = smooth([[30, 122], [22, 92], [30, 60], [56, 32], [96, 14], [140, 10], [182, 20], [214, 44], [232, 76], [234, 106], [222, 126], [200, 134], [176, 130], [156, 128], [136, 132], [116, 134], [96, 138], [74, 140], [50, 136]]);
  const sulci = [
    [[74, 106], [64, 86], [80, 62], [118, 52], [160, 54], [188, 66], [197, 84]],
    [[94, 56], [90, 44], [97, 34], [94, 22]], [[126, 52], [122, 40], [130, 30], [128, 16]], [[166, 56], [174, 44], [170, 32], [178, 22]],
    [[64, 74], [52, 66], [44, 70], [34, 64]], [[58, 110], [46, 106], [40, 96], [28, 98]], [[52, 128], [40, 122]],
    [[194, 88], [204, 74], [214, 62], [222, 50]], [[198, 110], [210, 104], [220, 104], [232, 98]], [[208, 86], [222, 80]],
  ].map((p) => groove(p, ctx, 1.6, 0.55)).join('');
  const callosum = tube([[90, 106, 6], [76, 98, 9], [76, 82, 10], [96, 68, 9], [130, 63, 8], [164, 68, 9], [186, 82, 12], [184, 98, 13]], 9, white, { layers: 8, edge: 0.9 });
  const fornix = tube([[176, 100], [150, 96], [122, 98], [106, 110], [106, 124]], 4.4, white, { layers: 5, edge: 0.7 });
  const cerebellum = form('an-hp-cb', smooth([[170, 136], [198, 132], [224, 140], [236, 160], [228, 186], [202, 198], [178, 194], [164, 174], [162, 150]]), '#d3a09b', { depth: 8, sw: 1.2 });
  const arbor = tree([[[172, 168, 6], [190, 164, 4], [206, 150, 2.5]], [[184, 166, 4], [200, 176, 3], [216, 182, 2]], [[190, 164, 3], [214, 160, 2.2]], [[178, 168, 4], [196, 186, 2.4]]], white, { layers: 4, edge: 0.6 });
  const stem = form('an-hp-bs', smooth([[144, 126], [166, 130], [168, 150], [162, 176], [158, 200], [158, 226], [136, 226], [134, 202], [124, 188], [116, 168], [118, 148], [128, 132]]), '#dcb3a8', { depth: 7, sw: 1.2, extra: groove([[120, 154], [136, 150], [150, 156]], '#dcb3a8', 1.2, 0.5) + groove([[124, 188], [140, 190]], '#dcb3a8', 1.2, 0.5) });
  const thalamus = s.ball(142, 110, 22, 13, thal, { sw: 1 });
  const hypD = smooth([[96, 112], [116, 112], [130, 122], [128, 136], [116, 144], [102, 143], [90, 130]]);
  const hypothalamus = form('an-hp-h', hypD, hyp, { depth: 6, sw: 1.2 }) + s.ball(131, 142, 6, 5, darker(hyp, 0.1), { sw: 0.9 });
  const chiasm = s.ball(84, 141, 9, 5.2, '#efdda0', { sw: 0.9 });
  // sphenoid bone: the sella turcica cradles the gland; the sphenoid sinus is the air space below
  const sella = form('an-hp-se', smooth([[40, 172], [64, 168], [72, 182], [90, 198], [112, 198], [124, 186], [124, 166], [133, 160], [139, 176], [134, 204], [108, 220], [66, 218], [42, 198]]), boneC, { depth: 6, sw: 1.2, extra: `<path d="${smooth([[56, 190], [70, 196], [86, 208], [106, 210], [118, 206], [96, 214], [64, 212], [52, 202]])}" fill="${darker(boneC, 0.22)}" fill-opacity="0.45"/>` });
  // posterior lobe continues the stalk; the anterior lobe sits in front of it and gets blood through the portal vessels
  const stalk = tube([[108, 140, 11], [106, 152, 8], [108, 166, 9]], 8.5, post, { layers: 7, edge: 0.9 });
  const pituitary = form('an-hp-p', smooth([[102, 166], [116, 163], [126, 172], [123, 187], [110, 192], [101, 182]]), post, { depth: 6, sw: 1.2 }) + form('an-hp-a', smooth([[74, 168], [92, 162], [103, 168], [106, 182], [96, 194], [80, 193], [70, 182]]), ant, { depth: 7, sw: 1.2 });
  const portal = tube([[101, 143], [98, 154], [94, 166]], 2.4, '#d8423e', { layers: 4, edge: 0.5 });
  const neurons = [[104, 122], [113, 126], [102, 131], [119, 133]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${darker(hyp, 0.45)}"/>`).join('') + line(open([[104, 122], [108, 142], [106, 156], [110, 176]]) + open([[113, 126], [110, 142], [108, 158], [114, 178]]) + open([[119, 133], [111, 146], [110, 160]]), darker(hyp, 0.45), 0.8, 0.7);
  return art(250, 230, s, `${sella}${cerebellum}${arbor.all}${stem}${form('an-hp-cx', cerebrum, ctx, { depth: 12, sw: 1.4, extra: sulci })}${callosum}${fornix}${thalamus}${hypothalamus}${chiasm}${stalk}${pituitary}${portal}${neurons}`);
}

export const SOFT_ANATOMY = { stomach, intestines, bladder, spleen, thyroid, 'adrenal-gland': adrenalGland, bone, skeleton, 'lymph-node': lymphNode, 'hypothalamus-pituitary': hypothalamusPituitary };
