/**
 * kit/icons/soft-proteins.mjs
 * Softly shaded kidney transporters and collagen IV. Schematics: which side, which direction, which cargo and how many.
 * No structure was traced. In the membrane icons the upper side is the lumen or the outside; the lower side is the cell.
 */
import { tube, smooth, studio, lighter, darker, art, arrow, helix } from './soft.mjs';

const ION = { Na: ['#8b7cc8', 'Na', '+'], K: ['#4a9c94', 'K', '+'], Cl: ['#6aa564', 'Cl', '−'], H: ['#5a8fc9', 'H', '+'] };
function cargo(s, kind, x, y, r = 18) {
  if (kind === 'glucose') return s.shape(`M${x - 19} ${y}L${x - 9.5} ${y - 16.5}H${x + 9.5}L${x + 19} ${y}L${x + 9.5} ${y + 16.5}H${x - 9.5}Z`, '#e3b34c', { sw: 1.5 });
  if (kind === 'water') return s.ball(x - 13, y + 9, 8, 8, '#eef2f5', { shade: 0.16 }) + s.ball(x + 13, y + 9, 8, 8, '#eef2f5', { shade: 0.16 }) + s.ball(x, y - 3, 14, 14, '#d2504a');
  const [color, base, mark] = ION[kind];
  return s.ball(x, y, r, r, color, { shine: 0.45 }) + `<text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${r}" font-weight="700" fill="#ffffff">${base}<tspan dy="-6" font-size="${(r * 0.72).toFixed(1)}">${mark}</tspan></text>`;
}
function membrane(s, gap) {
  const head = s.dome('#e3bd86', { shine: 0.7 }); let tails = ''; let heads = '';
  for (let x = 9; x < 238; x += 13.9) {
    if (x > gap[0] - 6 && x < gap[1] + 6) continue;
    for (const d of [-1, 1]) {
      const y = 120 + d * 29; heads += `<circle cx="${x.toFixed(1)}" cy="${y}" r="6.6" fill="${head}" stroke="#8d6b3f" stroke-width="0.9"/>`;
      for (const k of [-2.4, 2.4]) tails += `M${(x + k).toFixed(1)} ${y - d * 5}q${k * 0.7} ${-d * 6} 0 ${-d * 11.5}t0 ${-d * 10}`;
    }
  }
  return `<path d="${tails}" fill="none" stroke="#cfa873" stroke-width="2" stroke-linecap="round"/>${heads}`;
}
const X = (v) => Number((120 + v).toFixed(1));
const half = (d, pts) => smooth(pts.map(([x, y]) => [120 + d * x, y]));
const BODY = {
  carrier: (s, c) => s.shape(half(-1, [[3, 78], [22, 66], [44, 72], [50, 96], [45, 122], [49, 148], [38, 170], [18, 172], [5, 160], [11, 136], [13, 116], [10, 94]]), c) + s.shape(half(1, [[3, 78], [22, 66], [44, 72], [50, 96], [45, 122], [49, 148], [38, 170], [18, 172], [5, 160], [11, 136], [13, 116], [10, 94]]), darker(c, 0.12)),
  // four subunits side by side around one pore
  tetramer: (s, c) => s.shape(`M${X(-12)} 74H${X(12)}V168H${X(-12)}Z`, darker(c, 0.45)) + [[-1, 34, 0.16], [1, 34, 0.2]].map(([d, x, t]) => s.shape(half(d, [[x - 16, 72], [x, 66], [x + 16, 74], [x + 20, 120], [x + 15, 166], [x, 173], [x - 15, 166], [x - 12, 120]]), darker(c, t))).join('') + [-1, 1].map((d) => s.shape(half(d, [[7, 78], [17, 72], [28, 79], [30, 120], [27, 162], [17, 168], [7, 161], [11, 120]]), d < 0 ? c : darker(c, 0.08))).join(''),
};
BODY.kir = (s, c) => [-1, 1].map((d) => s.shape(half(d, [[8, 162], [30, 158], [42, 172], [38, 196], [20, 204], [8, 198]]), darker(c, 0.15))).join('') + BODY.tetramer(s, c);
BODY.enac = (s, c) => s.shape(`M${X(-8)} 70H${X(8)}V168H${X(-8)}Z`, darker(c, 0.45)) + [[-1, c], [1, darker(c, 0.16)]].map(([d, k]) => s.shape(half(d, [[8, 84], [22, 80], [26, 120], [23, 164], [14, 170], [6, 162], [9, 120]]), k) + s.shape(half(d, [[6, 88], [8, 66], [20, 50], [42, 46], [56, 60], [52, 82], [32, 92]]), k)).join('') + s.shape(smooth([[120, 60], [134, 66], [134, 84], [120, 92], [106, 84], [106, 66]]), lighter(c, 0.18));
BODY.pump = (s, c) => s.shape(smooth([[148, 92], [156, 74], [178, 66], [192, 78], [186, 96], [166, 100]]), '#d6b27c') + tube([[163, 94], [160, 120], [158, 160]], 11, '#d6b27c') + s.shape(smooth([[72, 78], [94, 70], [120, 76], [142, 72], [152, 88], [148, 120], [146, 158], [120, 168], [92, 164], [72, 154], [70, 118]]), c) + s.shape(smooth([[62, 170], [86, 160], [104, 174], [98, 198], [72, 202], [56, 188]]), darker(c, 0.1)) + s.shape(smooth([[136, 168], [160, 162], [182, 178], [180, 204], [156, 212], [136, 196]]), darker(c, 0.18)) + s.shape(smooth([[94, 162], [122, 156], [144, 168], [142, 194], [118, 204], [94, 192]]), lighter(c, 0.12));

/** top / bottom: cargo shown on that side. flow: arrows as [x, 'in' | 'out']. */
const transporter = (id, color, kind, gap, flow, top, bottom = []) => (o = {}) => {
  const s = studio(id); const line = o.line ?? '#3d4852'; const pale = o.halo ?? '#ffffff';
  const row = (list, y) => { const step = list.length > 3 ? 40 : 44; return list.map((k, i) => cargo(s, k, 120 + (Array.isArray(k) ? 0 : (i - (list.length - 1) / 2) * step), y)).join(''); };
  const arrows = flow.map(([x, dir]) => { const p = dir === 'in' ? [[x, top.length ? 46 : 40], [x, 100], [x, 206]] : [[x, 196], [x, 140], [x, 38]]; return arrow(p, pale, 9, 21) + arrow(p, line, 5, 17); }).join('');
  return art(240, 240, s, `${membrane(s, gap)}${BODY[kind](s, color)}${arrows}${row(top, 22)}${row(bottom, 219)}`);
};
/** Ions on both sides at chosen places, for exchangers and the pump. */
const exchanger = (id, color, kind, gap, moves) => (o = {}) => {
  const s = studio(id); const line = o.line ?? '#3d4852'; const pale = o.halo ?? '#ffffff'; let arrows = ''; let ions = '';
  for (const [what, n, dir, x] of moves) {
    const y = dir === 'in' ? 22 : 219; const p = dir === 'in' ? [[x, 44], [x, 110], [x, 222]] : [[x, 197], [x, 130], [x, 18]];
    arrows += arrow(p, pale, 9, 21) + arrow(p, line, 5, 17);
    ions += Array.from({ length: n }, (_, i) => cargo(s, what, x + (x < 120 ? -1 : 1) * i * 33, y, 16)).reverse().join('');
  }
  return art(240, 240, s, `${membrane(s, gap)}${BODY[kind](s, color)}${arrows}${ions}`);
};

const A3 = '#4f9d94'; const A4 = '#8f80cc'; const A5 = '#dd9450'; const NC = [A3, A4, A5];
const trimer = (s, x, y, r, d = 1) => s.ball(x + d * r * 0.1, y - r * 0.82, r, r * 0.92, A4) + s.ball(x + d * r * 1.05, y + r * 0.2, r, r * 0.92, A5) + s.ball(x - d * r * 0.35, y + r * 0.72, r, r * 0.92, A3);
export function collagenIV() {
  const s = studio('c4');
  return art(240, 130, s, `${helix([10, 92], [196, 46], NC, 9, { turns: 5, amp: 8 })}${trimer(s, 205, 43, 15)}`);
}
export function collagenIVMisfolded() {
  const s = studio('cm'); const bump = (t) => Math.exp(-(((t - 0.52) / 0.19) ** 2));
  return art(240, 170, s, `${helix([10, 124], [196, 78], NC, 9, { turns: 5, amp: (t) => 8 * (1 - 0.85 * bump(t)), drift: (t, k) => bump(t) * [-36, 6, 28][k] })}${trimer(s, 205, 75, 15)}`);
}
export function nc1Hexamer() {
  const s = studio('nc');
  return art(260, 130, s, `${helix([4, 65], [98, 65], NC, 9, { turns: 3, amp: 8 })}${helix([256, 65], [162, 65], NC, 9, { turns: 3, amp: 8 })}${trimer(s, 107, 65, 21, -1)}${trimer(s, 153, 65, 21, 1)}`);
}
/** Four protomers meet at each 7S junction (gold); two meet head to head at each NC1 hexamer. */
export function collagenNetwork() {
  const s = studio('cn'); const P = [[60, 62], [182, 54], [56, 180], [186, 184]]; const E = [[0, 1], [0, 2], [1, 3], [2, 3]]; const ends = [[0, [8, 12]], [1, [232, 8]], [2, [10, 234]], [3, [234, 234]], [0, [4, 78]], [1, [238, 76]], [2, [4, 172]], [3, [238, 172]]];
  const rod = (a, b, t = 2) => helix(a, b, NC, 5, { turns: t, amp: 4.4, parts: 10 }); let out = ''; let nc = '';
  for (const [i, j] of E) { const a = P[i]; const b = P[j]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; out += rod(a, m) + rod(b, m); const v = Math.abs(a[0] - b[0]) < 30; nc += [[-1, A3], [1, A5]].map(([d, c]) => [-1, 1].map((e) => s.ball(m[0] + (v ? e * 7.5 : d * 8), m[1] + (v ? d * 8 : e * 7.5), 9, 8.6, e < 0 ? A4 : c, { sw: 0.9 })).join('')).join(''); }
  for (const [i, e] of ends) out += rod(P[i], e, 1);
  return art(240, 240, s, `${out}${nc}${P.map(([x, y]) => s.ball(x, y, 11, 11, '#d7b25e')).join('')}`);
}

export const SOFT_PROTEINS = {
  'na-k-atpase': exchanger('pu', '#6f9bcb', 'pump', [68, 170], [['Na', 3, 'out', 92], ['K', 2, 'in', 136]]),
  sglt2: transporter('sg', '#e0b765', 'carrier', [70, 170], [[120, 'in']], ['Na', 'glucose']),
  glut2: transporter('gu', '#df9a66', 'carrier', [70, 170], [[120, 'in']], ['glucose']),
  nhe3: exchanger('nh', '#6fb0a6', 'carrier', [70, 170], [['Na', 1, 'in', 92], ['H', 1, 'out', 148]]),
  nkcc2: transporter('nk', '#a98cc9', 'carrier', [70, 170], [[120, 'in']], ['Na', 'Cl', 'Cl', 'K']),
  ncc: transporter('nt', '#86b981', 'carrier', [70, 170], [[120, 'in']], ['Na', 'Cl']),
  enac: transporter('en', '#9d8fd0', 'enac', [92, 148], [[120, 'in']], ['Na']),
  romk: transporter('ro', '#5fa79f', 'kir', [70, 170], [[120, 'out']], [], ['K']),
  'aquaporin-2': transporter('aq', '#7fb2dc', 'tetramer', [66, 174], [[120, 'in']], ['water']),
  'collagen-iv': collagenIV, 'collagen-iv-misfolded': collagenIVMisfolded, 'nc1-hexamer': nc1Hexamer, 'collagen-network': collagenNetwork,
};
