/**
 * kit/icons/soft-batch.mjs
 * Softly shaded scanners and tests with people, plus cochlea, islet, sarcomere, albumin, antibody and rough ER.
 * Albumin, antibody and sarcomere are schematics: they show parts and arrangement, not a traced structure.
 */
import { tube, tree, smooth, helix, studio, darker, lighter, art, form } from './soft.mjs';
import { profile, lyingProfile, crop } from './soft-profile.mjs';

const SKIN = '#e6b696'; const HAIR = '#5a4031'; const f1 = (v) => Number(v.toFixed(1));
const box = (s, x, y, w, h, r, c, across = false) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${s.linear([[0, lighter(c, 0.5)], [0.45, c], [1, darker(c, 0.22)]], across ? [0, 0, 1, 0] : [0, 0, 0, 1])}" stroke="${darker(c, 0.5)}" stroke-width="1.2"/>`;
const screen = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#20303b"/><path d="M${x + 5} ${y + h * 0.55}h${w * 0.22}l${w * 0.06} ${-h * 0.28}l${w * 0.1} ${h * 0.5}l${w * 0.08} ${-h * 0.36}l${w * 0.05} ${h * 0.14}H${x + w - 5}" fill="none" stroke="#8fe0c4" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;

const put = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${k})">${b}</g>`;
/** Person lying on their back, head to the left. The couch surface is y = 0; about 212 long. */
export const LYING = 0.53;
export const lying = (s, key, o = {}) => `<g transform="scale(${LYING})">${lyingProfile(s, key, o)}</g>`;
export const pillow = (s, x, y) => s.shape(`M${x} ${y - 10}C${x + 10} ${y - 15} ${x + 34} ${y - 14} ${x + 44} ${y - 9}C${x + 48} ${y - 5} ${x + 48} ${y - 1} ${x + 42} ${y}H${x + 2}C${x - 3} ${y - 2} ${x - 3} ${y - 7} ${x} ${y - 10}Z`, '#e9eef2', { shade: 0.14 });

export function dxa() {
  const s = studio('dx'); s.name = 'dx';
  return art(260, 200, s, `${box(s, 20, 168, 40, 22, 4, '#8593a0')}${box(s, 196, 168, 40, 22, 4, '#8593a0')}${box(s, 8, 148, 244, 22, 8, '#c3ccd5')}${box(s, 214, 24, 18, 128, 5, '#aab6c1', true)}<path d="M118 62H160L186 148H92Z" fill="${s.linear([[0, '#7fc4e8', 0.55], [1, '#7fc4e8', 0.12]])}"/>${pillow(s, 16, 148)}${put(22, 146, 1, lying(s, 'dx'))}${box(s, 106, 22, 128, 22, 8, '#c3ccd5')}${box(s, 112, 40, 54, 24, 6, '#5f86b3')}<rect x="122" y="60" width="34" height="5" rx="2" fill="#2d3741"/>`);
}
export function mri() {
  const s = studio('mr'); const ring = (r, c, o = 1) => `<circle cx="120" cy="104" r="${r}" fill="none" stroke="${c}" stroke-width="2" opacity="${o}"/>`;
  return art(240, 236, s, `${box(s, 12, 8, 216, 196, 46, '#dfe5ea')}<circle cx="120" cy="104" r="80" fill="${s.radial([[0, '#b9c5cf'], [0.8, '#cfd8df'], [1, '#eef2f5']], { cx: 0.5, cy: 0.5, r: 0.5 })}" stroke="#8f9daa" stroke-width="1.4"/><circle cx="120" cy="104" r="62" fill="${s.radial([[0, '#141c23'], [0.55, '#2b3945'], [1, '#75879a']], { cx: 0.5, cy: 0.42, r: 0.58 })}" stroke="#5f6f7d" stroke-width="2"/>${ring(50, '#8da0b1', 0.5)}${ring(38, '#8da0b1', 0.35)}${form('mr-t', smooth([[82, 120], [96, 102], [120, 96], [144, 102], [158, 120], [156, 138], [120, 142], [84, 138]]), '#6f94bf', { depth: 10, sw: 1.2 })}${s.shape('M86 136C88 124 152 124 154 136L156 146H84Z', '#e9eef2', { shade: 0.14 })}${s.ball(101, 121, 3.5, 6, SKIN)}${s.ball(139, 121, 3.5, 6, SKIN)}${s.ball(120, 118, 19, 21, HAIR, { shine: 0.3 })}${s.shape('M66 144H174L190 168H50Z', '#c3ccd5')}${box(s, 50, 168, 140, 12, 4, '#8593a0')}${box(s, 92, 180, 56, 46, 5, '#aab6c1', true)}${box(s, 70, 222, 100, 10, 5, '#8593a0')}${box(s, 180, 30, 26, 18, 4, '#5d6b78')}<circle cx="188" cy="39" r="3" fill="#79cf86"/><circle cx="198" cy="39" r="3" fill="#6fc1ee"/>`);
}
export function metabolicHood() {
  const s = studio('mh'); s.name = 'mh'; const dome = 'M14 148V112C14 66 40 48 66 48S118 66 118 112V148Z';
  return art(266, 206, s, `${box(s, 200, 68, 8, 84, 2, '#8593a0', true)}${box(s, 22, 168, 14, 30, 3, '#8593a0')}${box(s, 226, 168, 14, 30, 3, '#8593a0')}${box(s, 6, 148, 254, 22, 8, '#c3ccd5')}${pillow(s, 22, 148)}${put(28, 146, 1, lying(s, 'mh', { shirt: '#7aa58a' }))}<path d="${dome}" fill="${s.linear([[0, '#dceef8', 0.62], [0.6, '#bcdcee', 0.3], [1, '#a5cce2', 0.45]], [0, 0, 1, 1])}" stroke="#7fa3ba" stroke-width="2.2"/><path d="M28 108C30 80 44 64 60 60" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85"/>${tube([[78, 50], [84, 26], [112, 18], [142, 24], [162, 36]], 9, '#9fb4c4', { shade: 0.26 })}${box(s, 158, 12, 92, 60, 8, '#c3ccd5')}${screen(166, 20, 54, 32)}${s.ball(236, 28, 5, 5, '#6cbb7a')}${s.ball(236, 44, 5, 5, '#e0a94e')}<path d="M168 62H212" stroke="#7d8a96" stroke-width="3" stroke-linecap="round"/>`);
}
export function exerciseMask() {
  const s = studio('em'); s.name = 'em'; const web = 'M43 41C34 37 20 34 3.5 33M43 55C34 54 22 49 7 45';
  const mask = `<path d="${web}" fill="none" stroke="#35414c" stroke-width="4.2"/><path d="${web}" fill="none" stroke="#7b8a98" stroke-width="1.8"/>${form('em-m', smooth([[48, 32], [53, 32.5], [60, 38], [63.5, 46], [61, 54], [54, 61], [46, 63.5], [42, 58], [42, 44]]), '#8fc0e0', { depth: 6, sw: 1 })}${tube([[60, 46], [66, 46], [71, 46]], 12, '#5d6b78', { cap: false, edge: 0.8 })}${s.ball(72, 46, 3.2, 6.6, '#c3ccd5', { sw: 0.8 })}${tube([[67, 52], [71, 64], [80, 74], [83, 92], [82, 134]], 3.6, '#4a5763', { edge: 0.6 })}`;
  return art(210, 264, s, `<g transform="translate(22 8) scale(1.94)">${crop('em', -14, -4, 112, 134, profile(s, 'p', { over: mask, wear: 'bust' }))}</g>`);
}

export function cochlea() {
  const s = studio('co'); const c = '#e3bd98'; const pts = []; const N = 46;
  for (let i = 0; i <= N; i += 1) { const t = i / N; const a = -0.35 + t * 2.62 * 2 * Math.PI; const r = 80 * (1 - t) ** 1.02 + 5; pts.push([112 + r * Math.cos(a), 112 + r * Math.sin(a) * 0.94, 42 * (1 - t) ** 0.82 + 8]); }
  const nerve = tree([[[112, 112, 20], [150, 168, 22], [184, 204, 20], [222, 230, 18]]], '#e6c65f', { edge: 1 }).all;
  const groove = pts.slice(0, -4).map(([x, y, w], i) => { const [p, q] = pts[i + 1]; const l = Math.hypot(p - x, q - y); return [x - ((q - y) / l) * w * 0.12, y + ((p - x) / l) * w * 0.12]; });
  return art(246, 240, s, `${nerve}${tube([[222, 22, 46], [206, 48, 44], [pts[0][0], pts[0][1], 42], ...pts.slice(1, 5)], 42, c, { edge: 1.4, shade: 0.28 })}${tube(pts, 30, c, { edge: 1.4, shade: 0.3 })}<path d="M${groove.map((p) => p.map(f1).join(' ')).join('L')}" fill="none" stroke="${darker(c, 0.3)}" stroke-width="1.1" opacity="0.45"/>${s.ball(217, 30, 11, 15, '#b98a78', { rot: 30 })}${s.ball(186, 62, 7, 9, '#b98a78', { rot: 40 })}`);
}
export function islet() {
  const s = studio('is'); const R = 96; const cells = []; const step = 23.5;
  for (let row = -4; row <= 4; row += 1) for (let j = -4; j <= 4; j += 1) { const jx = 2.6 * Math.sin(row * 5.1 + j * 3.7); const jy = 2.6 * Math.cos(row * 2.9 + j * 4.3); const x = (j + (row % 2 ? 0.5 : 0)) * step + jx; const y = row * step * 0.88 + jy; const d = Math.hypot(x, y); if (d < R - 9) cells.push([120 + x, 120 + y, d, row * 7 + j * 3]); }
  const kind = (d, n) => (d > 62 ? (n % 5 === 0 ? '#5fa79f' : n % 4 === 1 ? '#9385cf' : '#e0905f') : n % 11 === 0 ? '#e0905f' : '#9385cf');
  const capillary = tree([[[8, 70, 13], [56, 84, 11], [104, 112, 10], [150, 122, 9], [196, 160, 10], [234, 176, 12]], [[104, 112, 9], [112, 76, 8], [142, 48, 7], [152, 14, 8]], [[128, 118, 8], [112, 160, 7], [86, 196, 7], [80, 230, 8]]], '#d5574f', { layers: 6 });
  const cell = ([x, y, d, n]) => { const c = kind(d, n); return s.ball(x, y, 13.2, 12.4, c, { sw: 1, rot: (n * 23) % 90 }) + s.ball(x + 1, y + 1, 4.8, 4.4, darker(c, 0.42), { sw: 0.5 }); };
  return art(240, 240, s, `<circle cx="120" cy="120" r="104" fill="${s.radial([[0, '#fbf0dc'], [0.85, '#f3dfbc'], [1, '#dcc092']], { cx: 0.5, cy: 0.5, r: 0.5 })}" stroke="#b59a6c" stroke-width="1.4"/>${cells.filter((_, i) => i % 3 !== 1).map(cell).join('')}${capillary.all}${cells.filter((_, i) => i % 3 === 1).map(cell).join('')}`);
}
export function sarcomere() {
  const s = studio('sm'); const rows = [26, 70, 114, 158]; const thick = [48, 92, 136];
  const zline = (x) => tube(Array.from({ length: 13 }, (_, i) => [x + (i % 2 ? 4 : -4), 6 + i * 14.4]), 7, '#5a8f7c');
  const actin = rows.map((y) => helix([22, y], [112, y], ['#e8a95c', '#d98c45'], 5.5, { turns: 5, amp: 3.2, parts: 8 }) + helix([258, y], [168, y], ['#e8a95c', '#d98c45'], 5.5, { turns: 5, amp: 3.2, parts: 8 })).join('');
  const titin = thick.map((y) => [[22, 70], [258, 210]].map(([a, b]) => { const p = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return `${f1(a + (b - a) * t)} ${f1(y + 4 * Math.sin(t * Math.PI * 12))}`; }); return `<path d="M${p.join('L')}" fill="none" stroke="#7f8fa0" stroke-width="1.7" stroke-linejoin="round"/>`; }).join('')).join('');
  const myosin = thick.map((y) => { let heads = ''; for (let i = 0; i < 5; i += 1) for (const d of [-1, 1]) for (const v of [-1, 1]) { const x = 140 + d * (25 + i * 10.5 + (v > 0 ? 5 : 0)); heads += tube([[x, y + v * 4], [x + d * 4, y + v * 10]], 3, '#b0555f', { edge: 0.7 }) + s.ball(x + d * 6, y + v * 13, 4.2, 3.2, '#c9656d', { sw: 0.8, rot: d * v * 30 }); } return heads + tube([[68, y, 7], [84, y, 11], [140, y, 11], [196, y, 11], [212, y, 7]], 11, '#b65a64'); }).join('');
  return art(280, 184, s, `${titin}${actin}${myosin}<path d="M140 30V154" stroke="#6a5aa8" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1 8"/>${zline(20)}${zline(260)}`);
}
/** Heart-shaped bundle of helices in three domains. */
export function albumin() {
  const s = studio('al'); const [I, II, III] = ['#e0a850', '#c98a4c', '#d9c06a'];
  const left = [[[32, 64], [62, 34]], [[70, 26], [100, 50]], [[28, 86], [78, 60]], [[36, 108], [92, 80]], [[52, 126], [100, 102]]]; const mid = [[[70, 144], [122, 118]], [[170, 144], [124, 126]], [[86, 164], [140, 146]], [[104, 186], [148, 164]], [[112, 204], [132, 190]]];
  const loop = (p) => tube(p, 4, '#b99862', { edge: 0.8 }); const rod = (p, c) => tube([p[0], [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], p[1]], 17, c, { shade: 0.3 });
  const loops = [[[62, 34], [64, 24], [70, 26]], [[32, 64], [20, 74], [28, 86]], [[78, 60], [94, 66], [92, 80]], [[36, 108], [36, 122], [52, 126]], [[100, 102], [112, 108], [122, 118]], [[70, 144], [70, 158], [86, 164]], [[140, 146], [154, 152], [148, 164]], [[104, 186], [102, 198], [112, 204]], [[170, 144], [186, 138], [188, 126]]];
  const m = (p) => p.map(([x, y]) => [240 - x, y]);
  return art(240, 222, s, `${loops.map(loop).join('')}${[...loops.slice(0, 4)].map((p) => loop(m(p))).join('')}${left.map((p) => rod(p, I)).join('')}${left.map((p) => rod(m(p), III)).join('')}${mid.map((p) => rod(p, II)).join('')}`);
}
/** IgG: two heavy chains (blue) and two light chains (green); the paler tips bind antigen. */
export function antibody() {
  const s = studio('ab2'); const H = '#6f94c9'; const L = '#6fb08f'; let out = '';
  const dom = (x, y, c, rot) => s.ball(x, y, 17, 25, c, { rot, sw: 1.3 }) + `<path d="M-6 -11C-2 -4 -8 4 -4 13M4 -13C8 -5 2 4 6 12" transform="translate(${f1(x)} ${f1(y)}) rotate(${rot})" fill="none" stroke="${darker(c, 0.3)}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>`;
  for (const d of [-1, 1]) {
    const u = [d * 0.66, -0.75]; const v = [d * 0.75, 0.66]; const at = (a, b) => [120 + d * 12 + u[0] * a + v[0] * b, 124 + u[1] * a + v[1] * b]; const rot = d * 41;
    out += tube([[120 + d * 11, 152], [120 + d * 8, 132], at(12, -6)], 7, H, { edge: 1 });
    out += dom(120 + d * 17, 216, H, 0) + dom(120 + d * 16, 170, H, d * 4);
    out += dom(...at(34, 15), L, rot) + dom(...at(34, -16), H, rot) + dom(...at(84, 15), lighter(L, 0.42), rot) + dom(...at(84, -16), lighter(H, 0.42), rot);
    const [p, q] = at(22, 0); out += `<path d="M${f1(p - v[0] * 6)} ${f1(q - v[1] * 6)}L${f1(p + v[0] * 6)} ${f1(q + v[1] * 6)}" stroke="#e0b23f" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  return art(240, 250, s, `${out}<path d="M111 136H129M110 145H130" stroke="#e0b23f" stroke-width="3.4" stroke-linecap="round"/>`);
}
export function roughER() {
  const s = studio('er'); const c = '#7fa3d1'; const arcs = [0, 1, 2, 3, 4].map((i) => { const y = 34 + i * 38; const bow = 16 - i * 2; const a = 22 + (i % 2) * 12; const b = 226 - ((i + 1) % 2) * 14; return Array.from({ length: 9 }, (_, k) => { const t = k / 8; return [a + (b - a) * t, y - bow * Math.sin(Math.PI * t) + 3 * Math.sin(t * 9 + i * 2), k === 0 || k === 8 ? 25 : k === 1 || k === 7 ? 21 : 17.5]; }); });
  const bridge = [[0, 6, 1], [1, 2, 2], [2, 6, 3], [3, 2, 4]].map(([i, k, j]) => [[arcs[i][k][0], arcs[i][k][1], 14], [(arcs[i][k][0] + arcs[j][k][0]) / 2 + 5, (arcs[i][k][1] + arcs[j][k][1]) / 2, 12], [arcs[j][k][0], arcs[j][k][1], 14]]);
  const lumen = [...arcs, ...bridge].map((p) => { const q = p.map(([x, y, w]) => [x, y, w]); return `<path d="M${q.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}" fill="none" stroke="${lighter(c, 0.72)}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');
  const ribo = arcs.flatMap((p, i) => Array.from({ length: 17 }, (_, n) => { const t = (n + 0.5) / 17; const k = Math.min(7, Math.floor(t * 8)); const u = t * 8 - k; const x = p[k][0] + (p[k + 1][0] - p[k][0]) * u; const y = p[k][1] + (p[k + 1][1] - p[k][1]) * u; const w = p[k][2] + (p[k + 1][2] - p[k][2]) * u; const v = n % 2 ? 1 : -1; if (bridge.some((b, m) => (m === i && v > 0 || m + 1 === i && v < 0) && Math.abs(b[v > 0 ? 0 : 2][0] - x) < 15)) return ''; return s.ball(x, y + v * (w / 2 + 2.6), 4, 3.6, '#9a5a88', { sw: 0.8 }); })).join('');
  return art(248, 214, s, `${tree([...arcs, ...bridge], c, { shade: 0.28, edge: 1.2 }).all}${lumen}${ribo}`);
}

export const SOFT_BATCH = { dxa, mri, 'metabolic-rate-hood': metabolicHood, 'gas-exchange-mask': exerciseMask, cochlea, islet, sarcomere, albumin, antibody, 'rough-er': roughER };
