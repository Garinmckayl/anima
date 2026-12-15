/**
 * kit/icons/soft-fluids.mjs
 * Body water: where it sits, how it moves, and what cells, plasma, brain and kidney do about it. Schematics.
 * Losing more water than salt (sweating) raises osmolality outside cells, so water leaves cells for tissue fluid and plasma;
 * drinking water reverses it. Compartment widths follow the usual textbook split (about 2/3 in cells, 1/4 between cells, 1/12 plasma).
 */
import { tube, smooth, studio, lighter, darker, art, arrow, form } from './soft.mjs';
import { headSide } from './soft-profile.mjs';
import { SOFT_ORGANS } from './soft-organs.mjs';

const f1 = (v) => Number(v.toFixed(1)); const CELL = '#a99ad6'; const FLUID = '#cfe6f5'; const PLASMA = '#f2d38a'; const BLUE = '#2f86c8';
const rbc = (s, x, y, k = 1, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${k})">${s.ball(0, 0, 10, 7.6, '#d2473f', { sw: 1 })}<ellipse cx="0.5" cy="0.5" rx="4.8" ry="3.2" fill="${darker('#d2473f', 0.26)}" opacity="0.75"/></g>`;
/** Cell outline: k = size, wrinkle = how far the edge folds in. */
function cell(s, key, x, y, R, { wrinkle = 0, color = CELL, nuc = 0.36 } = {}) {
  const N = wrinkle ? 22 : 10; const d = smooth(Array.from({ length: N }, (_, i) => { const a = (i / N) * 2 * Math.PI; const q = 1 + (wrinkle ? (i % 2 ? -wrinkle : wrinkle * 0.5) : 0.025 * Math.sin(i * 4.1)); return [x + R * q * Math.cos(a), y + R * q * 0.96 * Math.sin(a)]; }));
  const bits = [[-0.55, -0.35, 24], [0.5, -0.5, -30], [0.56, 0.4, 40], [-0.45, 0.52, -18]].map(([a, b, r]) => `<ellipse cx="${f1(x + a * R)}" cy="${f1(y + b * R)}" rx="${f1(R * 0.15)}" ry="${f1(R * 0.075)}" transform="rotate(${r} ${f1(x + a * R)} ${f1(y + b * R)})" fill="#e0a25e" stroke="#9a6430" stroke-width="0.8"/>`).join('');
  return form(key, d, color, { depth: R * 0.28, sw: 1.8 }) + bits + s.ball(x + R * 0.03, y + R * 0.04, R * nuc, R * nuc * 0.94, '#7d6bb8', { sw: 1 }) + s.ball(x + R * 0.1, y + R * 0.1, R * 0.11, R * 0.11, '#54448c', { sw: 0.5 });
}
const drops = (s, list, r = 3) => { const fill = s.dome('#7cc0ee', { shine: 0.75 }); return list.map(([x, y, k = 1]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * k)}" fill="${fill}" stroke="#3f7fae" stroke-width="0.8"/>`).join(''); };
const ringArrows = (x, y, a, b, n, off = 0.3) => Array.from({ length: n }, (_, i) => { const t = off + (i / n) * 2 * Math.PI; const p = (r) => [x + r * Math.cos(t), y + r * Math.sin(t)]; return arrow([p(a), p((a + b) / 2), p(b)], BLUE, 5, 15); }).join('');

export function compartments() {
  const s = studio('bc2'); const id = 'soft-bc2-c'; const X = [10, 157, 212, 231];
  const cells = [[44, 50, 27], [104, 46, 26], [40, 112, 26], [98, 106, 28], [48, 172, 27], [108, 168, 26]].map(([x, y, R], i) => cell(s, `bc2-${i}`, x, y, R)).join('');
  const fibres = Array.from({ length: 11 }, (_, i) => `<path d="M${163 + (i % 2) * 5} ${26 + i * 16.5}q10 -7 20 0t20 0" fill="none" stroke="#8fb3c9" stroke-width="2" stroke-linecap="round" opacity="0.8"/>`).join('');
  const cellsR = Array.from({ length: 11 }, (_, i) => rbc(s, 221.5 + (i % 2 ? 2 : -2), 24 + i * 17, 0.62, i * 37)).join('');
  return art(241, 218, s, `<clipPath id="${id}"><rect x="10" y="10" width="221" height="198" rx="14"/></clipPath><g clip-path="url(#${id})"><rect x="10" y="10" width="147" height="198" fill="${s.linear([[0, '#e2dcf4'], [1, '#c3b7e3']])}"/><rect x="${X[1]}" y="10" width="55" height="198" fill="${s.linear([[0, '#e2f1fa'], [1, '#b4d7ec']])}"/><rect x="${X[2]}" y="10" width="20" height="198" fill="${s.linear([[0, '#f8e2ad'], [1, '#e6bd62']])}"/>${cells}${fibres}${drops(s, [[170, 40], [196, 62], [178, 88], [200, 112], [168, 130], [190, 152], [174, 178], [202, 190]])}${cellsR}<path d="M157 10V208" stroke="#7a69ab" stroke-width="4" stroke-dasharray="11 4"/><path d="M212 10V208" stroke="#b9514b" stroke-width="3.5" stroke-dasharray="14 4"/></g><rect x="10" y="10" width="221" height="198" rx="14" fill="none" stroke="#5f6f80" stroke-width="2"/>`);
}
/** Cells above a capillary. out = true: water leaves the cells (dehydration). */
function shift(id, out) {
  return () => {
    const s = studio(id); const w = out ? 0.085 : 0; const R = out ? 26 : 33; const vh = out ? 34 : 46; const vy = 186 - vh / 2; const clip = `soft-${id}-c`;
    const cells = [[48, 54], [122, 50], [196, 56]].map(([x, y], i) => cell(s, `${id}-${i}`, x, y, R, { wrinkle: w, nuc: out ? 0.42 : 0.34 })).join('');
    const vessel = `<rect x="4" y="${vy}" width="236" height="${vh}" fill="${s.linear([[0, '#e9b94f'], [0.35, '#f9e3ac'], [1, '#dba848']])}"/>${[vy, vy + vh].map((y) => Array.from({ length: 5 }, (_, i) => `<rect x="${4 + i * 48}" y="${f1(y - 4)}" width="45" height="8" rx="4" fill="${s.linear([[0, '#f0a49b'], [1, '#c45a54']])}" stroke="#8e3a38" stroke-width="1"/><ellipse cx="${26 + i * 48}" cy="${f1(y)}" rx="7" ry="2.6" fill="#8d4a78"/>`).join('')).join('')}`;
    const red = Array.from({ length: 8 }, (_, i) => rbc(s, 20 + i * 29, vy + vh / 2 + (i % 2 ? 1 : -1) * (out ? 4 : 9), 0.82, i * 41)).join('');
    const d = out ? [[86, 84], [160, 88], [30, 100], [214, 104]] : [[86, 70], [160, 76], [18, 104], [226, 110], [84, 112], [160, 118], [104, 132], [214, 140], [24, 140]];
    const arrows = [48, 122, 196].map((x) => (out ? arrow([[x, 86], [x, 108], [x, 140]], BLUE, 6, 17) : arrow([[x, 152], [x, 130], [x, 96]], BLUE, 6, 17))).join('');
    return art(244, 222, s, `<clipPath id="${clip}"><rect x="4" y="4" width="236" height="214" rx="12"/></clipPath><g clip-path="url(#${clip})"><rect x="4" y="4" width="236" height="214" fill="${s.linear(out ? [[0, '#f4efe6'], [1, '#e8dccb']] : [[0, '#e6f3fb'], [1, '#c3dff0']])}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${6 + ((i * 59) % 210)} ${100 + ((i * 17) % 46)}q9 -6 18 0t18 0" fill="none" stroke="#b3a895" stroke-width="1.6" opacity="0.55" stroke-linecap="round"/>`).join('')}${drops(s, d)}${vessel}${red}${cells}${arrows}</g><rect x="4" y="4" width="236" height="214" rx="12" fill="none" stroke="#5f6f80" stroke-width="1.8"/>`);
  };
}
const single = (id, R, wrinkle, dir) => () => { const s = studio(id); const c = cell(s, id, 110, 110, R, { wrinkle, nuc: R < 60 ? 0.42 : R > 72 ? 0.32 : 0.36 }); return art(220, 220, s, `${c}${dir ? (dir > 0 ? ringArrows(110, 110, 108, 84, 6, 0.52) : ringArrows(110, 110, 62, 104, 6, 0.52)) : ''}`); };
/** Same red cells, less plasma: the fraction of blood taken up by cells rises. */
function plasma(id, h) {
  return () => {
    const s = studio(id); const cy = 80; const t = cy - h / 2; const c = '#d4574f'; const at = [[-70, -0.5, 10], [-42, 0.42, 60], [-16, -0.32, -30], [12, 0.52, 20], [38, -0.5, 80], [64, 0.2, -15], [-62, 0.05, 110], [74, -0.6, 40], [-30, -0.72, 5], [58, 0.74, 35]];
    const cells = at.map(([x, q, r]) => rbc(s, 116 + x, cy + q * (h / 2 - 11), 1, r)).join('');
    return art(240, 160, s, `${tube([[-6, cy], [60, cy], [180, cy], [246, cy]], h + 16, c, { cap: false, shade: 0.3 })}<path d="M34 ${t}H206C214 ${t + h * 0.3} 214 ${t + h * 0.7} 206 ${t + h}H34C26 ${t + h * 0.7} 26 ${t + h * 0.3} 34 ${t}Z" fill="${s.linear([[0, '#e3b34b'], [0.3, '#fae7b6'], [1, '#e0b04e']])}" stroke="#8e3a38" stroke-width="1.6"/>${cells}`);
  };
}
/** Brain senses concentrated blood; the pituitary releases vasopressin; the kidney keeps water. */
export function vasopressin() {
  const s = studio('vp'); const k = SOFT_ORGANS.kidney({}); const scale = 118 / k.h;
  const brain = smooth([[16, 22], [22, 10], [34, 6], [45, 11], [49, 20], [45, 28], [36, 30], [30, 33], [20, 33]]);
  const folds = '<path d="M20 22q5 -5 9 0t9 -1M24 14q5 3 9 -1t9 2M30 29q3 -5 8 -4t7 -3" fill="none" stroke="#a8646c" stroke-width="1" stroke-linecap="round"/>';
  // blood carries the hormone down the neck and round to the kidney
  const path = [[80, 92], [74, 112], [66, 140], [64, 168], [78, 192], [108, 192], [144, 171]]; const vessel = tube(path, 10, '#d2564d', { shade: 0.3 });
  const dots = [[74, 112], [68, 132], [64.5, 152], [66, 174], [79, 192], [100, 194], [122, 185]].map(([x, y]) => s.ball(x, y, 3.8, 3.8, '#5fd0b4', { sw: 0.8 })).join('');
  return art(270, 252, s, `<g transform="translate(6 4) scale(2.1)">${headSide(s, 'vp-h')}<path d="${brain}" fill="${s.dome('#e6a6a4', { shade: 0.2 })}" stroke="#a0565c" stroke-width="0.9"/>${folds}${tube([[31, 31, 2.6], [33, 35, 2.2], [34.5, 37, 2]], 2, '#c77d52', { edge: 0.4, layers: 4 })}</g>${vessel}${dots}<g transform="translate(6 4) scale(2.1)">${s.ball(35.5, 39, 3.8, 3.2, '#e09a45', { sw: 0.7 })}</g><g transform="translate(${f1(140 + k.w * scale)} 126) scale(${(-scale).toFixed(4)} ${scale.toFixed(4)})">${k.inner}</g>`);
}
export const SOFT_FLUIDS = { 'body-compartments': compartments, 'fluid-shift-dehydration': shift('fs1', true), 'fluid-shift-rehydration': shift('fs2', false), 'cell-hydrated': single('ch1', 70, 0, 0), 'cell-shrunken': single('ch2', 54, 0.085, -1), 'cell-swollen': single('ch3', 80, 0, 1), 'plasma-volume-normal': plasma('pv1', 92), 'plasma-volume-low': plasma('pv2', 54), 'vasopressin-axis': vasopressin };
