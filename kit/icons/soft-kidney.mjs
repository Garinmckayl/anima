/**
 * kit/icons/soft-icons.mjs
 * Original, softly shaded kidney icons. Each builder returns { w, h, inner } (see art() in soft.mjs). All are schematic.
 */
import { tube, smooth, studio, lighter, darker, art } from './soft.mjs';

const file = (w, h, title, s, body) => art(w, h, s, body);
export const C = { pct: '#d99a6c', thin: '#e3c07a', tal: '#8f86c9', dct: '#6fae9b', duct: '#6b9ac4', artery: '#cf4f48', vein: '#b5606f', capillary: '#e0736a', podo: '#9d8fd0', cream: '#f7e7cf', capsule: '#e8c9a4', nucleus: '#6a5aa8', mito: '#d9774f', cell: '#f0c9a8', steel: '#b9c4cf', navy: '#4a6b95', skin: '#e6b596' };

/** Capillary loops of the tuft, back to front. */
function tuft(cx, cy, R, width) {
  const loops = [[-66, 0.98], [58, 1], [-112, 0.94], [104, 0.96], [-28, 0.9], [150, 0.95], [22, 0.95], [-150, 0.9], [186, 0.72], [82, 0.62], [-88, 0.6], [-8, 0.55]];
  return loops.map(([deg, len], i) => {
    const a = (deg * Math.PI) / 180; const u = [Math.sin(a), Math.cos(a)]; const v = [u[1], -u[0]]; const L = R * len; const w = R * 0.23;
    const root = [cx + u[0] * R * 0.08, cy - R * 0.66]; // every loop starts at the vascular pole
    const at = (f, side) => [root[0] + (cx + u[0] * L - root[0]) * f + v[0] * side * w, root[1] + (cy + u[1] * L - root[1]) * f + v[1] * side * w];
    return tube([at(0.1, -0.3), at(0.45, -0.95), at(0.8, -1), at(0.95, 0), at(0.8, 1), at(0.45, 0.95), at(0.12, 0.3)], width, i % 3 === 1 ? '#d8625c' : C.capillary, { piece: 9 });
  }).join('');
}

export function glomerulus() {
  const s = studio('gl'); const cx = 120; const cy = 128; const R = 62;
  const arterioles = tube([[70, 12, 19], [80, 34, 18], [98, 54, 16], [113, 88, 14]], 18, C.artery) + tube([[172, 14, 13], [160, 36, 13], [142, 55, 12], [128, 90, 12]], 13, C.vein);
  const outer = smooth([[120, 46], [166, 56], [196, 92], [200, 134], [182, 174], [146, 202], [120, 208], [94, 202], [58, 174], [40, 134], [44, 92], [74, 56]]);
  const inner = smooth([[120, 54], [160, 63], [187, 96], [191, 134], [174, 169], [143, 194], [120, 199], [97, 194], [66, 169], [49, 134], [53, 96], [80, 63]]);
  const flat = [[48, 108, 80], [46, 146, 98], [70, 180, 130], [170, 180, 50], [194, 146, 82], [192, 108, 100]].map(([x, y, r]) => s.ball(x, y, 6.5, 3, C.nucleus, { rot: r, sw: 0.8 })).join('');
  const feet = [[-58, 46], [-24, 62], [20, 64], [52, 48], [64, 6], [-66, 4], [-50, -32], [50, -34], [2, 26], [-30, 14], [32, 12]].map(([dx, dy], i) => s.ball(cx + dx * 0.86, cy + dy * 0.84 + 6, 9, 6.6, C.podo, { rot: i * 37, sw: 0.9 }) + s.ball(cx + dx * 0.86, cy + dy * 0.84 + 6, 4, 3.2, C.nucleus, { rot: i * 37, sw: 0.5 })).join('');
  const exit = tube([[120, 188, 24], [120, 210, 26], [124, 228, 28], [134, 244, 28]], 26, C.pct, { cap: false });
  return file(240, 250, 'Glomerulus', s, `${exit}<path d="${outer}" fill="${s.dome(C.capsule, { r: 0.75 })}" stroke="${darker(C.capsule, 0.5)}" stroke-width="1.3"/><path d="${inner}" fill="${s.radial([[0, '#fffaf0'], [0.7, C.cream], [1, '#e9cfae']], { cx: 0.5, cy: 0.5, r: 0.6 })}" stroke="${darker(C.capsule, 0.35)}" stroke-width="0.9"/>${flat}${tuft(cx, cy + 4, R, 13.5)}${arterioles}${feet}`);
}

/** The thick ascending limb returns to its own corpuscle and passes between the two arterioles (macula densa). */
const PLAIN = { pct: '#d5dade', thin: '#d5dade', tal: '#d5dade', dct: '#d5dade', duct: '#d5dade' };
function nephronArt(id, C) {
  const s = studio(id);
  const wall = darker(C.duct, 0.5); const bore = s.linear([[0, darker(C.duct, 0.3)], [0.3, lighter(C.duct, 0.62)], [0.6, C.duct], [1, darker(C.duct, 0.38)]], [0, 0, 1, 0]);
  const duct = `<path d="M195 30V338A12 4.5 0 0 0 219 338V30Z" fill="${bore}" stroke="${wall}" stroke-width="1.1"/><ellipse cx="207" cy="30" rx="12" ry="4.5" fill="${darker(C.duct, 0.42)}" stroke="${wall}" stroke-width="1.1"/>`;
  const pct = tube([[72, 84, 13], [86, 98], [104, 92], [106, 72], [90, 62], [84, 44], [100, 30], [120, 38], [122, 58], [132, 74], [130, 96], [112, 110], [96, 120], [94, 142], [94, 176]], 15, C.pct);
  const thin = tube([[94, 174, 13], [94, 190, 8], [94, 250], [95, 300], [104, 322], [118, 322], [126, 300], [126, 262], [126, 238, 8]], 7.5, C.thin);
  const tal = tube([[126, 244, 9], [126, 228, 13], [126, 180], [126, 142], [108, 130], [78, 122, 12], [48, 122, 12], [24, 110, 12], [14, 88, 12], [20, 62, 12]], 13, C.tal);
  const dct = tube([[19, 64, 12], [26, 44], [44, 36], [56, 48], [72, 38], [72, 18], [100, 10], [132, 12], [148, 24], [142, 44], [158, 56], [172, 42], [184, 52], [204, 60, 13]], 12.5, C.dct);
  const bx = 46; const by = 88;
  const vessels = tube([[2, 70, 9], [14, 76, 9], [30, 83, 8]], 9, C.artery) + tube([[2, 104, 7], [14, 99, 7], [30, 94, 7]], 7, C.vein);
  const corpuscle = s.ball(bx, by, 27, 26, C.capsule, { r: 0.8 }) + `<ellipse cx="${bx}" cy="${by}" rx="23.5" ry="22.5" fill="${C.cream}"/>` + `<g transform="rotate(-90 ${bx} ${by})">${tuft(bx, by + 1, 20, 5.6)}</g>`;
  return file(236, 350, 'Nephron', s, `${duct}${thin}${pct}${tal}${corpuscle}${vessels}${dct}`);
}

export const nephron = () => nephronArt('ne', C);
/** Nephron with one segment in colour and the rest in grey. */
export const nephronMarked = (...marks) => () => nephronArt(`ne${marks[0]}`, { ...C, ...PLAIN, ...Object.fromEntries(marks.map((m) => [m, darker(C[m], 0.06)])) });
/** Separated pieces of tubule and one glomerulus. */
export function tubuleSegments() {
  const s = studio('ts');
  const bits = [[[[14, 34], [44, 18], [72, 34], [100, 24]], 17, C.pct], [[[138, 22], [170, 34], [214, 20]], 15, C.dct], [[[20, 84], [58, 70], [96, 78]], 15, C.tal], [[[132, 78], [176, 66], [222, 78]], 19, C.duct], [[[18, 130], [56, 120], [92, 130]], 9, C.thin], [[[126, 126], [152, 112], [180, 124], [206, 112]], 17, C.pct], [[[84, 180], [110, 166], [136, 178]], 15, C.tal]].map(([q, w, c]) => tube(q, w, c)).join('');
  return art(236, 214, s, `${bits}${s.ball(42, 176, 30, 29, C.capsule, { r: 0.8 })}<ellipse cx="42" cy="176" rx="26" ry="25" fill="${C.cream}"/>${tuft(42, 177, 22, 6)}${tube([[168, 190], [192, 172], [222, 182]], 15, C.dct)}`);
}
export function endothelialCell() {
  const s = studio('ec'); const c = '#e58f86';
  const pores = [22, 40, 58, 182, 200, 218].map((x) => `<ellipse cx="${x}" cy="97" rx="4.2" ry="6" fill="#fbe6df" stroke="#a5525a" stroke-width="1"/>`).join('');
  return art(240, 150, s, `${s.shape('M6 90C40 88 70 84 88 62C102 46 138 46 152 62C170 84 200 88 234 90C239 91 239 106 234 107H6C1 106 1 91 6 90Z', c)}${pores}${s.ball(120, 76, 25, 15, C.nucleus)}${s.ball(127, 78, 6, 4.4, '#4b3d85', { sw: 0.5 })}${mito(s, 80, 94, 20, 9, 0)}${mito(s, 160, 94, 20, 9, 0)}<rect x="2" y="113" width="236" height="8" rx="4" fill="${s.linear([[0, '#f3e2bd'], [1, '#cfae75']])}" stroke="#a88a55" stroke-width="0.8"/>`);
}
/** One mitochondrion with cristae, for use inside cells. */
export function mito(s, x, y, len, w, rot) {
  const folds = Array.from({ length: Math.floor(len / 7) }, (_, i) => { const fx = -len / 2 + 7 + i * 6.6; const up = i % 2 ? 1 : -1; return `<path d="M${fx.toFixed(1)} ${(up * w * 0.36).toFixed(1)}L${fx.toFixed(1)} ${(-up * w * 0.14).toFixed(1)}" stroke="${darker(C.mito, 0.3)}" stroke-width="2" stroke-linecap="round"/>`; }).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}" rx="${w / 2}" fill="${s.dome(C.mito, { cy: 0.2 })}" stroke="${darker(C.mito, 0.5)}" stroke-width="1.1"/><rect x="${-len / 2 + 2.4}" y="${-w / 2 + 2.4}" width="${len - 4.8}" height="${w - 4.8}" rx="${w / 2 - 2.4}" fill="${lighter(C.mito, 0.55)}"/>${folds}</g>`;
}

export function proximalCell() {
  const s = studio('pc');
  const villi = Array.from({ length: 24 }, (_, i) => { const x = 32 + i * 6.45; const h = 30 + 3 * Math.sin(i * 2.1); return `<path d="M${(x - 2.5).toFixed(1)} 58V${(54 - h + 2.5).toFixed(1)}a2.5 2.5 0 0 1 5 0V58Z" fill="${s.linear([[0, lighter(C.cell, 0.55)], [1, C.cell]])}" stroke="${darker(C.cell, 0.42)}" stroke-width="0.8"/>`; }).join('');
  const cell = `M26 60C26 54 30 52 36 52H180C186 52 190 54 190 60V198C190 206 186 209 181 209C176 209 176 200 171 200S166 209 160 209S155 200 149 200S144 209 138 209S133 200 127 200S122 209 116 209S111 200 105 200S100 209 94 209S89 200 83 200S78 209 72 209S67 200 61 200S56 209 50 209S44 201 40 201S37 209 34 209C29 209 26 206 26 198Z`;
  const folds = [61, 105, 149, 83, 127, 171].map((x, i) => `<path d="M${x} 200C${x - 3} 186 ${x + 3} 176 ${x} ${i < 3 ? 148 : 160}" fill="none" stroke="${darker(C.cell, 0.38)}" stroke-width="1.3" stroke-linecap="round"/>`).join('');
  const mitos = [[50, 168, 46, 15, 90], [72, 176, 34, 14, 88], [94, 172, 42, 15, 92], [116, 176, 36, 14, 90], [138, 170, 42, 15, 89], [160, 176, 34, 14, 92], [179, 166, 40, 13, 90], [52, 114, 34, 14, 72], [164, 112, 36, 14, 104]].map((m) => mito(s, ...m)).join('');
  const vesicles = [[58, 76, 6], [78, 70, 4.5], [98, 78, 5.5], [124, 72, 5], [146, 78, 6], [166, 70, 4.5], [112, 66, 3.5]].map(([x, y, r]) => s.ball(x, y, r, r, '#9cc3dd', { sw: 0.8 })).join('');
  const nuc = s.ball(108, 118, 29, 25, C.nucleus, { shine: 0.5 }) + s.ball(117, 122, 7.5, 6.5, '#4b3d85', { sw: 0.5 });
  const base = `<rect x="14" y="212" width="188" height="8" rx="4" fill="${s.linear([[0, '#f3e2bd'], [1, '#cfae75']])}" stroke="#a88a55" stroke-width="0.8"/>`;
  return file(216, 226, 'Proximal tubule cell', s, `${villi}${s.shape(cell, C.cell, { shine: 0.5, shade: 0.16, r: 1 })}${folds}${vesicles}${mitos}${nuc}${base}`);
}

export function bloodPressure() {
  const s = studio('bp');
  const arm = s.shape(smooth([[6, 62], [60, 50], [120, 46], [180, 50], [246, 60], [248, 96], [246, 118], [180, 124], [120, 130], [60, 128], [6, 122], [4, 92]]), C.skin, { shine: 0.5, shade: 0.2, cx: 0.5, cy: 0.1, r: 1 });
  const cuff = `<path d="M72 38C69 66 69 112 72 140C92 146 148 146 168 140C171 112 171 66 168 38C148 32 92 32 72 38Z" fill="${s.linear([[0, '#8fabcd'], [0.3, '#5d80ad'], [0.75, C.navy], [1, '#2f4769']])}" stroke="#2b3f5e" stroke-width="1.3"/><path d="M146 35C149 64 149 114 146 143" fill="none" stroke="#2b3f5e" stroke-width="1" opacity="0.6"/><path d="M79 45C76 70 76 108 79 133" fill="none" stroke="#c9d8ea" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8"/><rect x="92" y="80" width="34" height="16" rx="3" fill="${s.linear([[0, '#eef3f8'], [1, '#c5d0dc']])}" stroke="#2b3f5e" stroke-width="0.8"/>`;
  const hose = tube([[118, 128], [122, 154], [148, 168], [172, 166], [186, 176]], 7, '#5a6673', { cap: false });
  const body = `<rect x="150" y="172" width="98" height="64" rx="10" fill="${s.linear([[0, '#f7f9fb'], [0.5, '#dbe2e9'], [1, '#aab6c2']])}" stroke="#66727e" stroke-width="1.3"/><rect x="159" y="181" width="58" height="46" rx="4" fill="${s.linear([[0, '#b9d3c4'], [1, '#d9eadf']])}" stroke="#5c6f66" stroke-width="1"/><path d="M164 206H176L180 194L187 217L192 203L195 206H212" fill="none" stroke="#2c4a3e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>${s.ball(232, 192, 8, 8, '#4f8fc4')}${s.ball(232, 215, 8, 8, '#c9d1d9')}`;
  return file(254, 242, 'Blood pressure cuff', s, `<g transform="translate(0 20) scale(1 0.78)">${arm}${cuff}</g>${hose}${body}`);
}

/** Epithelial cell on its basement membrane, with the features that tell the nephron segments apart. */
function cell(id, color, { h = 120, w = 150, mitos = 6, folds = true, villi = 0, cilium = false, vesicles = [], plicae = false, aqp = false }) {
  const s = studio(id); const L = (216 - w) / 2; const R = L + w; const top = 196 - h; const base = 196;
  const k = Math.floor(w / 22) * 2; const st = w / k; let foot = `M${L} ${top + 8}C${L} ${top + 2} ${L + 4} ${top} ${L + 10} ${top}H${R - 10}C${R - 4} ${top} ${R} ${top + 2} ${R} ${top + 8}V${base - 6}`;
  if (folds) for (let i = 0; i < k; i += 1) { const x = R - i * st; foot += `C${(x - st * 0.4).toFixed(1)} ${i % 2 ? base + 4 : base + 5} ${(x - st * 0.6).toFixed(1)} ${i % 2 ? base - 4 : base + 5} ${(x - st).toFixed(1)} ${i % 2 ? base : base - 4}`; } else foot += `C${R} ${base + 2} ${L} ${base + 2} ${L} ${base - 6}`;
  let out = '';
  if (villi) out += Array.from({ length: villi }, (_, i) => { const x = L + 12 + (i * (w - 24)) / (villi - 1); const v = 9 + 2.5 * Math.sin(i * 2.3); return `<path d="M${(x - 2.4).toFixed(1)} ${top + 4}V${(top - v).toFixed(1)}a2.4 2.4 0 0 1 4.8 0V${top + 4}Z" fill="${lighter(color, 0.35)}" stroke="${darker(color, 0.42)}" stroke-width="0.8"/>`; }).join('');
  if (plicae) out += Array.from({ length: 7 }, (_, i) => { const x = L + 16 + (i * (w - 32)) / 6; return s.shape(`M${x - 9} ${top + 4}C${x - 7} ${top - 10} ${x - 6} ${top - 19 - (i % 2) * 4} ${x} ${top - 19 - (i % 2) * 4}C${x + 7} ${top - 18} ${x + 5} ${top - 8} ${x + 9} ${top + 4}Z`, color, { sw: 1, shine: 0.5, shade: 0.12 }); }).join('');
  if (cilium) out += tube([[R - 44, top + 4, 5], [R - 43, top - 18, 4.4], [R - 34, top - 40, 3.6], [R - 18, top - 54, 2.6]], 4.5, lighter(color, 0.2));
  out += s.shape(`${foot}Z`, color, { shine: 0.5, shade: 0.16, r: 1 });
  const n = mitos; const gap = (w - 22) / Math.max(1, n); const ml = Math.min(48, h * 0.38);
  if (folds) out += Array.from({ length: n - 1 }, (_, i) => { const x = L + 11 + gap * (i + 1); return `<path d="M${x.toFixed(1)} ${base - 3}C${(x - 3).toFixed(1)} ${base - 18} ${(x + 3).toFixed(1)} ${base - 26} ${x.toFixed(1)} ${(base - ml - 6 - (i % 2) * 8).toFixed(1)}" fill="none" stroke="${darker(color, 0.38)}" stroke-width="1.3" stroke-linecap="round"/>`; }).join('');
  out += Array.from({ length: n }, (_, i) => mito(s, L + 11 + gap * (i + 0.5), base - 10 - ml / 2 + (i % 2) * 3, ml - (i % 2) * 6, Math.min(15, gap * 0.78), 90)).join('');
  out += vesicles.map(([x, y, r, c]) => s.ball(L + x * w, top + y, r, r, c, { sw: 0.8 })).join('');
  if (aqp) out += Array.from({ length: 5 }, (_, i) => { const x = L + 20 + i * 17; return s.shape(`M${x - 4} ${top - 6}Q${x - 1.4} ${top} ${x - 4} ${top + 7}H${x - 0.8}V${top - 6}ZM${x + 4} ${top - 6}Q${x + 1.4} ${top} ${x + 4} ${top + 7}H${x + 0.8}V${top - 6}Z`, '#4f8fc4', { sw: 0.7 }); }).join('');
  const ny = folds ? top + (h - ml - 8) * 0.52 : top + h * 0.5; const nr = Math.min(24, (h - ml) * 0.32, h * 0.34);
  out += s.ball(108, ny, nr * 1.2, nr, C.nucleus, { shine: 0.5 }) + s.ball(108 + nr * 0.3, ny + nr * 0.15, nr * 0.28, nr * 0.24, '#4b3d85', { sw: 0.5 });
  out += `<rect x="${L - 14}" y="${base + 7}" width="${w + 28}" height="8" rx="4" fill="${s.linear([[0, '#f3e2bd'], [1, '#cfae75']])}" stroke="#a88a55" stroke-width="0.8"/>`;
  return { s, out };
}
const wrap = (o) => art(216, 216, o.s, o.out);
export const thickLimbCell = () => wrap(cell('ta', '#b7afe0', { h: 130, mitos: 8, villi: 9, cilium: true }));
export const distalCell = () => wrap(cell('dc', '#a3d0c0', { h: 112, mitos: 9, villi: 5 }));
export const principalCell = () => wrap(cell('pr', '#a9cbe8', { h: 112, mitos: 4, cilium: true, aqp: true, vesicles: [[0.16, 22, 6, '#5d9fd3'], [0.1, 42, 5, '#5d9fd3'], [0.8, 20, 6, '#5d9fd3'], [0.9, 38, 5, '#5d9fd3'], [0.24, 36, 4, '#5d9fd3']] }));
export const intercalatedCell = () => wrap(cell('ic', '#8cbfc2', { h: 116, mitos: 7, plicae: true, vesicles: [[0.14, 20, 6, '#e0a05a'], [0.1, 38, 5, '#e0a05a'], [0.26, 31, 4.5, '#e0a05a'], [0.78, 16, 5.5, '#e0a05a'], [0.9, 34, 6, '#e0a05a']] }));
export function thinLimbCell() {
  const s = studio('tl'); const c = '#ecd09a';
  const body = s.shape('M10 112C40 110 62 108 78 96C92 84 124 84 138 96C154 108 176 110 206 112C210 113 210 124 206 125H10C6 124 6 113 10 112Z', c, { shine: 0.5, shade: 0.18 });
  return art(216, 216, s, `${body}${s.ball(108, 106, 22, 12, C.nucleus)}${s.ball(114, 108, 5, 3.8, '#4b3d85', { sw: 0.5 })}${mito(s, 62, 117, 18, 8, 0)}${mito(s, 156, 117, 18, 8, 0)}<rect x="2" y="131" width="212" height="8" rx="4" fill="${s.linear([[0, '#f3e2bd'], [1, '#cfae75']])}" stroke="#a88a55" stroke-width="0.8"/>`);
}

const slab = (s, y, h, stops) => `<rect x="8" y="${y}" width="244" height="${h}" rx="3" fill="${s.linear(stops)}" stroke="#a88a55" stroke-width="0.9"/>`;
/** Fenestrated endothelium: flat pads with gaps. */
const endothelium = (s, y) => Array.from({ length: 7 }, (_, i) => s.shape(`M${14 + i * 34.5} ${y + 8}C${14 + i * 34.5} ${y - 1} ${36 + i * 34.5} ${y - 1} ${38 + i * 34.5} ${y + 8}C${38 + i * 34.5} ${y + 17} ${14 + i * 34.5} ${y + 17} ${14 + i * 34.5} ${y + 8}Z`, '#e58f86', { sw: 1 })).join('');
const foot = (s, x, y, w, top, c = C.podo) => s.shape(`M${x - w * 0.3} ${top}C${x - w * 0.28} ${(top + y) / 2} ${x - w / 2} ${y - 12} ${x - w / 2} ${y - 4}Q${x - w / 2} ${y} ${x - w / 2 + 4} ${y}H${x + w / 2 - 4}Q${x + w / 2} ${y} ${x + w / 2} ${y - 4}C${x + w / 2} ${y - 12} ${x + w * 0.28} ${(top + y) / 2} ${x + w * 0.3} ${top}Z`, c, { sw: 1.1 });
export function filtrationBarrier() {
  const s = studio('fb'); const xs = [34, 72, 110, 148, 186, 224];
  const slits = xs.slice(1).map((x) => `<path d="M${x - 25} 106H${x - 13}" stroke="#4b3d85" stroke-width="2.2"/>`).join('');
  const body = s.shape('M22 62C50 62 70 54 88 34C104 14 156 14 172 34C190 54 210 62 238 62C246 62 246 78 238 78H22C14 78 14 62 22 62Z', C.podo);
  return art(260, 200, s, `${slits}${xs.map((x, i) => foot(s, x, 116, 28, 72, i % 2 ? '#b0a4dc' : C.podo)).join('')}${body}${s.ball(130, 44, 25, 15, C.nucleus)}${s.ball(137, 46, 6, 4.4, '#4b3d85', { sw: 0.5 })}${slab(s, 119, 9, [[0, '#fbf1d8'], [1, '#efdcae']])}${slab(s, 128, 17, [[0, '#dcb968'], [0.5, '#cda550'], [1, '#b98e3e']])}${slab(s, 145, 9, [[0, '#efdcae'], [1, '#fbf1d8']])}${endothelium(s, 161)}`);
}
/** Alport: basement membrane of uneven thickness, split into strands, under a flattened (effaced) podocyte foot. */
export function alportBarrier() {
  const s = studio('ab');
  const gbm = smooth([[6, 108], [40, 112], [74, 104], [108, 114], [146, 103], [184, 113], [220, 105], [254, 110], [254, 134], [226, 160], [192, 140], [160, 168], [124, 142], [92, 164], [58, 138], [30, 154], [6, 134]]);
  const strands = [[[8, 118], [46, 124], [84, 114], [122, 126], [160, 114], [204, 124], [252, 117]], [[8, 130], [40, 134], [78, 126], [118, 136], [156, 128], [196, 130], [252, 128]], [[30, 148], [58, 130], [92, 154], [124, 134], [160, 158], [192, 134], [226, 152]], [[20, 122], [60, 138], [104, 120], [150, 144], [190, 120], [240, 138]]].map((q, i) => tube(q, 3.4, i % 2 ? '#c79a45' : '#b5873a', { edge: 0.6 })).join('');
  const holes = [[66, 130, 7, 3], [108, 128, 8, 3], [142, 136, 7, 3.4], [176, 126, 8, 3], [212, 132, 7, 3], [36, 128, 6, 2.6]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#fff6e0"/>`).join('');
  const pod = s.shape('M10 88C44 84 70 70 88 46C104 24 156 24 172 46C190 70 216 84 250 88C256 90 256 106 250 108C220 102 200 112 184 109C164 105 150 98 130 104C110 112 92 102 74 101C56 102 36 110 10 107C4 104 4 90 10 88Z', C.podo);
  return art(260, 210, s, `<path d="${gbm}" fill="${s.linear([[0, '#f4e0ae'], [1, '#d7b469']])}" stroke="#a88a55" stroke-width="1.2"/>${holes}${strands}${pod}${s.ball(130, 62, 25, 16, C.nucleus)}${s.ball(137, 64, 6, 4.4, '#4b3d85', { sw: 0.5 })}${endothelium(s, 174)}`);
}

export function fibrosis() {
  const s = studio('fi'); const wave = (y, a, w, c, ph) => tube(Array.from({ length: 9 }, (_, i) => [4 + i * 29, y + a * Math.sin(i * 1.25 + ph)]), w, c, { edge: 0.8 });
  const back = [[26, 7, 0], [44, 6, 1], [150, 8, 2], [172, 7, 0.6], [194, 7, 1.4]].map(([y, a, p], i) => wave(y, a, 11, i % 2 ? '#8fb4d9' : '#729cc8', p)).join('');
  const cellShape = s.shape('M8 104C50 100 72 82 98 78C122 74 146 76 164 84C188 96 206 98 234 92C208 112 190 116 168 124C144 132 112 132 92 124C66 114 46 110 8 104Z', '#e79a90');
  const fibres = [0, 1, 2].map((i) => `<path d="M${44 + i * 6} ${103 + i * 5}C90 ${92 + i * 12} 150 ${92 + i * 12} ${198 - i * 6} ${99 + i * 5}" fill="none" stroke="#b7564f" stroke-width="1.4" opacity="0.6"/>`).join('');
  return art(240, 220, s, `${back}${cellShape}${fibres}${s.ball(126, 102, 24, 13, C.nucleus)}${s.ball(133, 104, 5.5, 4, '#4b3d85', { sw: 0.5 })}${wave(62, 6, 11, '#8fb4d9', 2.2)}${wave(138, 7, 11, '#729cc8', 0.3)}`);
}
export function mesangialCell() {
  const s = studio('me'); const c = '#b48ac0'; const arms = [[-80, 92], [-28, 96], [22, 92], [70, 88], [122, 94], [170, 90], [222, 94]];
  const matrix = `<path d="${smooth([[120, 22], [186, 40], [216, 100], [204, 170], [150, 214], [84, 212], [32, 166], [22, 98], [58, 40]])}" fill="${s.radial([[0, '#efe6c9'], [0.8, '#f5eed9'], [1, '#e4d7b0']], { cx: 0.5, cy: 0.5, r: 0.55 })}" stroke="#c4b27c" stroke-width="1"/>`;
  const limbs = arms.map(([d, l], i) => { const a = (d * Math.PI) / 180; const b = a + (i % 2 ? 0.28 : -0.24); return tube([[120, 120, 40], [120 + 44 * Math.cos(a), 120 + 44 * Math.sin(a), 22], [120 + l * 0.75 * Math.cos(b), 120 + l * 0.75 * Math.sin(b), 11], [120 + l * Math.cos(a), 120 + l * Math.sin(a), 5]], 20, c, { piece: 8 }); }).join('');
  return art(240, 236, s, `${matrix}${limbs}${`<path d="${smooth([[120, 82], [150, 90], [160, 120], [148, 150], [120, 158], [92, 150], [80, 120], [92, 90]])}" fill="${s.radial([[0, lighter(c, 0.55)], [0.7, c], [1, c, 0]], { cx: 0.42, cy: 0.36, r: 0.62 })}"/>`}${s.ball(120, 120, 25, 20, C.nucleus)}${s.ball(128, 123, 6.5, 5.4, '#4b3d85', { sw: 0.5 })}`);
}

export const SOFT_KIDNEY = { nephron, 'nephron-proximal': nephronMarked('pct'), 'nephron-tal': nephronMarked('tal'), 'nephron-dct': nephronMarked('dct'), 'tubule-segments': tubuleSegments, 'endothelial-cell': endothelialCell, glomerulus, 'filtration-barrier': filtrationBarrier, 'gbm-alport': alportBarrier, 'mesangial-cell': mesangialCell, fibrosis, 'cell-proximal': proximalCell, 'cell-thin-limb': thinLimbCell, 'cell-tal': thickLimbCell, 'cell-dct': distalCell, 'cell-principal': principalCell, 'cell-intercalated': intercalatedCell, 'blood-pressure-cuff': bloodPressure };
