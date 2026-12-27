/**
 * kit/icons/soft-cells.mjs: softly shaded drawings, registered in index.mjs (NEW_ICONS).
 * Blood, immune, nerve, liver and sweat-gland cells. Schematics: parts and arrangement are right, sizes between icons are not to scale.
 */
import { tube, tree, smooth, spline, studio, darker, lighter, art, form } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const rnd = (i) => { const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
const NUC = '#6a5aa8'; const NUC2 = '#7d6bb8';
/** Closed outline from radii at even angles round (x, y). */
const blob = (x, y, radii, sy = 1, turn = 0) => smooth(radii.map((r, i) => { const a = turn + (i / radii.length) * 2 * Math.PI; return [x + r * Math.cos(a), y + r * Math.sin(a) * sy]; }));
/** Scattered points inside a circle (deterministic). */
const scatter = (n, x, y, R, seed = 1) => Array.from({ length: n }, (_, i) => { const a = rnd(i + seed) * 2 * Math.PI; const r = Math.sqrt(rnd(i * 3 + seed + 7)) * R; return [x + r * Math.cos(a), y + r * Math.sin(a), i]; });
const dot = (x, y, r, c, o = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
const nucleolus = (s, x, y, r = 5) => s.ball(x, y, r, r * 0.9, '#4b3d85', { sw: 0.5, shine: 0.4 });

/** Neutrophil: pale granular cytoplasm and a nucleus of four lobes joined by thin strands. */
export function neutrophil() {
  const s = studio('ce-ne'); const c = '#e7d2e4';
  const cyto = form('ce-ne-c', blob(120, 120, Array.from({ length: 16 }, (_, i) => 96 + 2 * Math.sin(i * 2.3) + 1.5 * Math.cos(i * 1.1)), 0.97), c, { depth: 26, sw: 1.8 });
  const grains = scatter(90, 120, 120, 84, 3).map(([x, y, i]) => dot(x, y, 1.7 + rnd(i + 40) * 0.8, i % 3 ? '#c79cc0' : '#b98ab6', 0.85)).join('');
  const lobes = [[76, 104, 21, 18, -30], [108, 76, 20, 17, 10], [150, 90, 21, 17, 40], [154, 140, 20, 17, -20]];
  const strands = lobes.slice(1).map((b, i) => { const a = lobes[i]; return tube([[a[0], a[1]], [(a[0] + b[0]) / 2 + 3, (a[1] + b[1]) / 2 + 4], [b[0], b[1]]], 5.5, NUC, { edge: 0.8, layers: 5 }); }).join('');
  const nuc = lobes.map(([x, y, rx, ry, r]) => s.ball(x, y, rx, ry, NUC, { rot: r, sw: 1.1, shine: 0.45 }) + `<ellipse cx="${f1(x + 4)}" cy="${f1(y + 3)}" rx="${f1(rx * 0.4)}" ry="${f1(ry * 0.3)}" fill="#4b3d85" opacity="0.35" transform="rotate(${r + 30} ${x + 4} ${y + 3})"/>`).join('');
  return art(240, 240, s, `${cyto}${grains}${strands}${nuc}`);
}

/** Bacterium: small green rod. */
const bacterium = (s, x, y, r, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${k})"><rect x="-15" y="-7" width="30" height="14" rx="7" fill="${s.linear([[0, lighter('#6fb08f', 0.45)], [0.45, '#6fb08f'], [1, darker('#6fb08f', 0.3)]])}" stroke="${darker('#6fb08f', 0.5)}" stroke-width="1.1"/></g>`;
/** Macrophage: large irregular cell with pseudopods closing round a bacterium, a kidney-shaped nucleus and phagosomes. */
export function macrophage() {
  const s = studio('ce-ma'); const c = '#dcb48c';
  const out = smooth([[46, 128], [22, 114], [14, 102], [24, 96], [52, 98], [66, 72], [62, 46], [70, 36], [82, 46], [92, 72], [120, 66], [150, 62], [174, 54], [186, 36], [204, 28], [222, 32], [228, 42], [212, 44], [198, 54], [192, 72], [196, 88], [214, 92], [234, 88], [244, 78], [250, 86], [240, 104], [210, 120], [214, 150], [204, 180], [180, 196], [162, 212], [150, 224], [138, 218], [140, 200], [110, 198], [80, 192], [56, 178], [40, 156]]);
  const bx = 216; const by = 68; const a = (-70 * Math.PI) / 180;
  const cyto = form('ce-ma-c', out, c, { depth: 26, sw: 1.8 });
  const kidney = smooth([[90, 108], [100, 92], [120, 88], [138, 94], [144, 108], [132, 118], [128, 132], [138, 146], [130, 160], [108, 162], [92, 150], [86, 130]]);
  const nuc = s.shape(kidney, NUC2, { sw: 1.1, shine: 0.45 }) + nucleolus(s, 110, 126, 5);
  const vac = (x, y, r, inner = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.radial([[0, '#fbf3e8'], [0.7, '#f1e0c9'], [1, darker(c, 0.12)]], { cx: 0.6, cy: 0.66, r: 0.7 })}" stroke="${darker(c, 0.45)}" stroke-width="1.1"/>${inner}`;
  const vacuoles = vac(178, 150, 17, bacterium(s, 178, 150, 30, 0.62)) + vac(160, 192, 10) + vac(70, 168, 11) + vac(184, 112, 8) + vac(92, 82, 8);
  const lyso = [[150, 128], [160, 170], [120, 184], [66, 140], [36, 106], [196, 132], [140, 78], [70, 58]].map(([x, y], i) => s.ball(x, y, 4, 3.6, '#a8586a', { sw: 0.7, rot: i * 30 })).join('');
  return art(260, 240, s, `${cyto}${bacterium(s, bx, by, (a * 180) / Math.PI + 90, 0.9)}${vacuoles}${lyso}${nuc}`);
}

/** Lymphocyte: thin rim of cytoplasm round a large nucleus, with receptors drawn by recept(angle, radius). */
function lymphocyte(s, key, c, recept) {
  const R = 78; const cyto = form(key, blob(120, 122, Array.from({ length: 14 }, (_, i) => R + 1.5 * Math.sin(i * 2.7))), c, { depth: 20, sw: 1.8 });
  const n = s.ball(124, 126, 63, 61, NUC, { sw: 1.1, shine: 0.4 });
  const chrom = [[104, 106, 12, 8, 20], [146, 112, 10, 7, -30], [114, 150, 13, 8, 10], [150, 150, 9, 7, 40], [128, 128, 7, 5, 0], [96, 132, 7, 6, 0]].map(([x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#4b3d85" opacity="0.4" transform="rotate(${r} ${x} ${y})"/>`).join('');
  const recs = Array.from({ length: 12 }, (_, i) => recept((i / 12) * 2 * Math.PI + 0.2, R)).join('');
  return `${recs}${cyto}${n}${chrom}`;
}
/** T cell: lymphocyte with paired T-cell receptor chains (alpha and beta) on its surface. */
export function tCell() {
  const s = studio('ce-tc'); const rc = '#2f8f88';
  const tcr = (a, R) => [-1, 1].map((k) => { const u = [Math.cos(a), Math.sin(a)]; const v = [-u[1], u[0]]; const x0 = 120 + u[0] * (R - 4) + v[0] * k * 3.4; const y0 = 122 + u[1] * (R - 4) + v[1] * k * 3.4; return tube([[x0, y0], [x0 + u[0] * 9, y0 + u[1] * 9], [x0 + u[0] * 17, y0 + u[1] * 17]], 4.8, k > 0 ? rc : lighter(rc, 0.25), { edge: 0.8, layers: 5 }); }).join('');
  return art(240, 244, s, lymphocyte(s, 'ce-tc-c', '#b4d6e8', tcr));
}
/** B cell: lymphocyte carrying Y-shaped membrane antibodies (B-cell receptors). */
export function bCell() {
  const s = studio('ce-bc'); const H = '#5d86c4';
  const bcr = (a, R) => { const u = [Math.cos(a), Math.sin(a)]; const p = (d, side = 0) => { const b = a + side * 0.62; return [120 + u[0] * (R + 12) + Math.cos(b) * d, 122 + u[1] * (R + 12) + Math.sin(b) * d]; }; const x0 = 120 + u[0] * (R - 4); const y0 = 122 + u[1] * (R - 4);
    return tube([[x0, y0], [x0 + u[0] * 8, y0 + u[1] * 8], p(0)], 4.6, H, { edge: 0.8, layers: 5 }) + [-1, 1].map((k) => tube([p(0), p(6, k), p(13, k)], 4.4, lighter(H, 0.18), { edge: 0.8, layers: 5 })).join(''); };
  return art(250, 254, s, `<g transform="translate(5 5)">${lymphocyte(s, 'ce-bc-c', '#d6c6ec', bcr)}</g>`);
}

/** Platelets: resting discs with granules, and one activated platelet spreading filopodia. */
export function platelets() {
  const s = studio('ce-pl'); const c = '#c4a3d8';
  const disc = (x, y, rx, ry, r) => `${s.ball(x, y, rx, ry, c, { rot: r, sw: 1.2, shine: 0.55 })}<g transform="rotate(${r} ${x} ${y})">${[[-7, -1], [3, 2], [9, -2], [-1, -3]].map(([a, b]) => dot(x + a * rx / 20, y + b * ry / 10, 1.9, '#7d5aa3', 0.8)).join('')}</g>`;
  const cx = 150; const cy = 128; const spikes = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 2 * Math.PI + 0.3 + 0.18 * Math.sin(i * 3.1); const L = 52 + 18 * rnd(i + 5); const bend = 0.25 * Math.sin(i * 1.7); const at = (d, w) => [cx + Math.cos(a + bend * d / L) * d, cy + Math.sin(a + bend * d / L) * d, w]; return [at(10, 16), at(26, 7.5), at(L * 0.7, 4), at(L, 2.6)]; });
  const act = tree(spikes, c, { layers: 7, edge: 1, shine: 0.5 }); const body = blob(cx, cy, Array.from({ length: 12 }, (_, i) => 30 + 3 * Math.sin(i * 2.1)));
  const centre = scatter(12, cx + 1, cy + 1, 11, 9).map(([x, y]) => dot(x, y, 2.3, '#6a4c92', 0.85)).join('');
  return art(240, 214, s, `${disc(52, 52, 24, 11, -16)}${disc(58, 150, 22, 10, 22)}${disc(118, 34, 20, 9, 8)}${disc(206, 196, 20, 9, -10)}${act.rim}<path d="${body}" fill="${darker(c, 0.55)}" stroke="${darker(c, 0.55)}" stroke-width="2.2"/>${act.body}<path d="${body}" fill="${s.dome(c, { shine: 0.5, shade: 0.12 })}"/>${centre}`);
}

/** Neuron: cell body and dendrites, a myelinated axon with nodes of Ranvier, and branching terminals with boutons. */
export function neuron() {
  const s = studio('ce-nu'); const c = '#e3b25a'; const my = '#f3ead6';
  const den = [[[62, 70, 20], [40, 46, 9], [26, 22, 4], [20, 6, 2.5]], [[40, 46, 7], [14, 44, 3.4], [4, 36, 2.4]], [[60, 66, 18], [72, 34, 8], [70, 14, 3.4]], [[72, 34, 6], [94, 20, 3], [106, 8, 2.4]], [[56, 78, 18], [28, 86, 9], [8, 80, 3.4]], [[28, 86, 6], [16, 108, 3.2], [8, 126, 2.4]], [[64, 86, 18], [52, 116, 8], [44, 146, 3.6], [38, 162, 2.4]], [[52, 116, 6], [72, 140, 3], [80, 158, 2.4]]];
  const soma = smooth([[66, 50], [84, 60], [98, 82], [94, 98], [74, 104], [54, 98], [44, 80], [50, 60]]);
  const axon = [[90, 92, 9], [104, 104, 5], [124, 118, 4.6], [160, 132, 4.6], [204, 136, 4.6], [244, 146, 4.6], [262, 156, 4.4]];
  const term = [[[262, 156, 4.4], [276, 142, 3.4], [286, 124, 3]], [[262, 156, 4.2], [280, 160, 3.4], [292, 166, 3]], [[262, 156, 4], [266, 176, 3.4], [270, 192, 3]]];
  const t = tree([...den, axon, ...term], c, { layers: 8, edge: 1, shine: 0.5 });
  const path = spline(axon.map(([x, y]) => [x, y]), 1); const seg = [[0.17, 0.39], [0.43, 0.65], [0.69, 0.91]];
  const myelin = seg.map(([a, b]) => tube(path.slice(Math.round(a * path.length), Math.round(b * path.length)).filter((_, i) => i % 4 === 0), 13, my, { edge: 1.1, shade: 0.42, shine: 0.5 })).join('');
  const boutons = [[288, 120, -40], [295, 167, 10], [271, 196, 80]].map(([x, y, r]) => s.ball(x, y, 7, 5.6, c, { rot: r, sw: 1 })).join('');
  return art(304, 210, s, `${t.rim}<path d="${soma}" fill="${darker(c, 0.55)}" stroke="${darker(c, 0.55)}" stroke-width="2.4"/>${t.body}<path d="${soma}" fill="${s.dome(c, { shine: 0.5, shade: 0.16 })}"/>${myelin}${boutons}${s.ball(70, 78, 15, 13.5, NUC, { shine: 0.45 })}${nucleolus(s, 73, 81, 4)}`);
}

/** Hepatocyte with two nuclei, glycogen rosettes and fat droplets. A bile canaliculus runs between it and its neighbour (right);
 *  the sinusoidal face (below) carries microvilli into the space of Disse, beside a sinusoid with a red cell. */
export function hepatocyte() {
  const s = studio('ce-he'); const c = '#e8a99a'; const pale = lighter(c, 0.35);
  const P = (pts) => `M${pts.map((p) => p.join(' ')).join('L')}Z`;
  const me = P([[44, 28], [176, 22], [198, 98], [186, 170], [70, 178], [24, 100]]);
  const other = P([[176, 22], [236, 30], [244, 110], [236, 168], [186, 170], [198, 98]]);
  const sinus = `<path d="M8 196C60 184 150 178 244 186V222H8Z" fill="${s.linear([[0, '#f6cfc6'], [1, '#e7a79d']])}" stroke="#b9666a" stroke-width="1.2"/><path d="M8 194C60 182 150 176 244 184" fill="none" stroke="#d27b78" stroke-width="2.2" stroke-dasharray="26 5"/>`;
  const villi = Array.from({ length: 22 }, (_, i) => { const x = 74 + i * 5.2; const y = 178 - (i * 8) / 22; return `M${f1(x)} ${f1(y)}v5.5`; }).join('');
  const rbc = s.ball(132, 204, 17, 9, '#d2473f', { sw: 1, rot: -4 }) + `<ellipse cx="133" cy="205" rx="8" ry="3.8" fill="${darker('#d2473f', 0.26)}" opacity="0.7" transform="rotate(-4 133 205)"/>`;
  const glyco = [[150, 60], [64, 140], [158, 140], [110, 160]].map(([x, y], k) => scatter(9, x, y, 9, k * 20).map(([u, v]) => dot(u, v, 1.6, '#a64f78', 0.8)).join('')).join('');
  const fat = [[60, 64, 9], [166, 108, 7], [122, 54, 5.5], [212, 72, 6]].map(([x, y, r]) => s.ball(x, y, r, r, '#f3d77c', { shine: 0.7, sw: 0.9 })).join('');
  const bile = `<g transform="rotate(74 188 62)"><ellipse cx="188" cy="62" rx="12" ry="6.2" fill="#a6c45a" stroke="#5f7a2c" stroke-width="1.1"/>${[-6, -2, 2, 6].map((d) => `<path d="M${188 + d} 57.4v2.4M${188 + d} 66.6v-2.4" stroke="#5f7a2c" stroke-width="0.9"/>`).join('')}</g>`;
  return art(252, 232, s, `<g transform="translate(0 6)">${sinus}${rbc}</g>${form('ce-he-n', other, pale, { depth: 16, sw: 1.4 })}${s.ball(226, 104, 14, 17, lighter(NUC2, 0.3), { shine: 0.4 })}${form('ce-he-c', me, c, { depth: 22, sw: 1.8 })}<path d="${villi}" stroke="${darker(c, 0.5)}" stroke-width="2" stroke-linecap="round"/>${glyco}${fat}${s.ball(86, 98, 19, 18, NUC2, { shine: 0.45 })}${nucleolus(s, 89, 100, 4)}${s.ball(140, 100, 19, 18, NUC2, { shine: 0.45 })}${nucleolus(s, 143, 102, 4)}${bile}`);
}

/** Cut through an eccrine secretory coil: clear cells on the basal side, dark cells lining the lumen, myoepithelial cells outside. */
export function sweatGlandCells() {
  const s = studio('ce-sw'); const X = 120; const Y = 120; const Ro = 88; const Ri = 32; const N = 7; const D = (2 * Math.PI) / N;
  const clear = '#efe3f2'; const dark = '#9c86c8'; const myo = '#c9736a';
  const pt = (r, a) => `${f1(X + r * Math.cos(a))} ${f1(Y + r * Math.sin(a))}`;
  const wedge = (o0, o1, i0, i1, ro = Ro) => `M${pt(ro, o0)}A${ro} ${ro} 0 0 1 ${pt(ro, o1)}L${pt(Ri, i1)}A${Ri} ${Ri} 0 0 0 ${pt(Ri, i0)}Z`;
  let cells = ''; let nuclei = '';
  for (let k = 0; k < N; k += 1) {
    const t = k * D - 1.2;
    cells += s.shape(wedge(t, t + 0.88 * D, t + 0.22 * D, t + 0.44 * D), clear, { sw: 1.2, shade: 0.18, shine: 0.5 });
    cells += s.shape(wedge(t + 0.88 * D, t + D, t + 0.44 * D, t + 1.22 * D), dark, { sw: 1.2, shine: 0.45 });
    const ac = t + 0.48 * D; nuclei += s.ball(X + 64 * Math.cos(ac), Y + 64 * Math.sin(ac), 9, 9, NUC2, { sw: 0.9, shine: 0.45 });
    const ad = t + 0.83 * D; nuclei += s.ball(X + 44 * Math.cos(ad), Y + 44 * Math.sin(ad), 6.5, 5.5, '#4b3d85', { sw: 0.8, shine: 0.4, rot: (ad * 180) / Math.PI });
  }
  const myoCells = Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * 2 * Math.PI + 0.15; const b = a + 0.58; const m = (a + b) / 2; return s.shape(`M${pt(Ro + 1, a)}Q${pt(Ro + 17, m)} ${pt(Ro + 1, b)}Q${pt(Ro + 4, m)} ${pt(Ro + 1, a)}Z`, myo, { sw: 0.9, shine: 0.4 }); }).join('');
  const tissue = `<circle cx="${X}" cy="${Y}" r="${Ro + 24}" fill="${s.radial([[0, '#fbf1e8'], [0.85, '#f5e2d2'], [1, '#e8c9b2']], { cx: 0.5, cy: 0.5, r: 0.5 })}" stroke="#c9a07e" stroke-width="1.2"/>`;
  const bm = `<circle cx="${X}" cy="${Y}" r="${Ro + 14}" fill="none" stroke="#b89656" stroke-width="2"/>`;
  const lumen = `<circle cx="${X}" cy="${Y}" r="${Ri}" fill="${s.radial([[0, '#f4fbff'], [0.7, '#cfe8f7'], [1, '#9cc8e4']], { cx: 0.62, cy: 0.66, r: 0.66 })}" stroke="#3f7fae" stroke-width="1.2"/>`;
  return art(240, 240, s, `${tissue}${cells}${nuclei}${lumen}${myoCells}${bm}`);
}

export const SOFT_CELLS = { neutrophil, macrophage, 't-cell': tCell, 'b-cell': bCell, platelets, neuron, hepatocyte, 'sweat-gland-cells': sweatGlandCells };
