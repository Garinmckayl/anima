/** kit/icons/kidney.mjs: whole organ to segment cell, plus injury markers and the Alport and proteostasis set. */
import { TRANSPORT_ICONS } from './membrane-proteins.mjs';

const KIDNEY = 'M66 10C94 8 108 34 106 62C104 92 88 112 66 110C50 109 46 96 50 84C53 74 52 68 46 62C40 55 44 50 49 42C53 34 46 12 66 10Z';

function kidney(c, o = {}) {
  const cortex = o.cortex ?? 'rose'; const med = o.medulla ?? 'red';
  let out = c.l('M50 52Q30 50 12 40', 'ink', 10) + c.l('M50 52Q30 50 12 40', 'red', 6.5) + c.l('M50 62Q30 62 10 60', 'ink', 11) + c.l('M50 62Q30 62 10 60', 'blue', 7.5) + c.l('M54 70Q36 74 32 112', 'ink', 9) + c.l('M54 70Q36 74 32 112', 'gold', 5.6);
  out += c.p(KIDNEY, cortex);
  for (const [x, y, a] of [[70, 28, 12], [89, 46, 62], [91, 70, 100], [76, 93, 160]]) out += c.g(`translate(${x} ${y}) rotate(${a})`, c.p('M0 13L-10 -6Q0 -13 10 -6Z', med, { sw: 1.5 }) + c.l('M-3 -6L0 8M3 -6L0 8', c.dk(med, 0.25), 1));
  out += c.p('M50 56Q60 54 64 42Q68 50 75 56Q70 62 76 68Q68 70 66 82Q60 70 51 68Z', 'cream', { sw: 1.6 });
  return out + c.hi('M68 15Q82 15 92 29Q80 20 66 20Z', 0.45) + (o.extra ?? '');
}

/**
 * Tubule epithelial cell, lumen on top.
 * o: { color, height, brush, mitos, cilium, infold, dots }
 */
function tubuleCell(c, o) {
  const top = 100 - o.height; const w = 46; let out = '';
  const body = (x, fill, main) => {
    let s = '';
    if (o.brush) for (let i = 0; i < 9; i++) s += c.r(x + 2.5 + i * 4.8, top - 15, 3.4, 19, 1.7, main ? c.lt(fill, 0.3) : fill, { sw: 1 });
    s += c.r(x, top, w, o.height, 6, fill);
    if (o.infold && main) for (let i = 0; i < 7; i++) s += c.l(`M${x + 6 + i * 5.7} 99V${100 - o.height * 0.42}`, 'ink', 1);
    return s;
  };
  out += body(-9, c.lt(o.color, 0.45), false) + body(83, c.lt(o.color, 0.45), false) + body(37, o.color, true);
  const mitoY = [76, 88, 64]; if (o.mitos) for (let i = 0; i < o.mitos; i++) out += c.g(`translate(${43 + (i % 5) * 8.5} ${mitoY[Math.floor(i / 5)] + (i % 2) * 2})`, c.r(-2.6, -6.5, 5.2, 13, 2.6, 'orange', { sw: 1.1 }) + c.l('M-1 -3H1.4M-1.4 0H1M-1 3H1.4', 'ink', 0.8));
  out += c.e(60, top + o.height * (o.mitos ? 0.3 : 0.5), Math.min(10, o.height * 0.36), Math.min(8, o.height * 0.3), c.dk(o.color, 0.35), { sw: 1.4 });
  if (o.cilium) out += c.l(`M60 ${top}Q64 ${top - 14} 58 ${top - 24}`, 'ink', 4) + c.l(`M60 ${top}Q64 ${top - 14} 58 ${top - 24}`, o.color, 1.8);
  if (o.dots) out += [[45, 8], [52, 6], [70, 7], [76, 11]].map(([x, y]) => c.e(x, top + y, 2.6, 2.6, o.dots, { sw: 1 })).join('');
  return `<clipPath id="tc"><rect width="120" height="120" rx="4"/></clipPath><g clip-path="url(#tc)">${out}</g>` + c.r(4, 102, 112, 6, 2, 'tan', { sw: 1.5 });
}
const cell = (id, title, o, tags = []) => ({ id, title, tags: ['nephron segment', 'epithelium', ...tags], draw: (c) => tubuleCell(c, o) });

const loops = (c, color, gap = 0) => { let o = ''; for (let i = 0; i < 4; i++) { const a = -0.7 + i * 0.47 + (gap * i) * 0.02; const x = 60 + Math.cos(a) * 24; const y = 62 + Math.sin(a) * 28; o += c.e(x, y, 12, 12, color, { sw: 1.6 }) + c.e(x, y, 6, 6, 'cream', { sw: 1.3 }); } for (let i = 0; i < 4; i++) { const a = Math.PI + 0.7 - i * 0.47; const x = 60 + Math.cos(a) * 24; const y = 62 + Math.sin(a) * 28; o += c.e(x, y, 12, 12, color, { sw: 1.6 }) + c.e(x, y, 6, 6, 'cream', { sw: 1.3 }); } return o; };

/** Slice through the filter: endothelium, basement membrane, foot processes. */
function barrier(c, alport) {
  const gbm = alport ? 'M4 62Q14 52 24 63T44 60T62 66T84 58T102 64T116 60V74Q104 82 92 73T70 80T50 72T28 80T4 74Z' : 'M4 60H116V74H4Z';
  let o = c.p(gbm, 'gold');
  if (alport) o += c.l('M12 68Q22 60 32 69T54 67T76 70T108 67M20 74Q30 68 40 72M64 73Q78 64 92 69', c.dk('gold', 0.45), 1.5);
  else o += c.hi('M6 62.5H114V66H6Z', 0.5);
  for (let i = 0; i < 5; i++) o += c.r(3 + i * 23.4, 80 + (alport ? 2 : 0), 17, 9, 4.5, 'rose', { sw: 1.6 });
  if (alport) o += c.p('M4 40Q30 34 60 38T116 38V54Q100 58 84 52T56 58T24 54T4 56Z', 'sky') + c.p('M40 40Q38 18 60 14Q82 18 80 40Z', 'sky') + c.f('M42 38H78V42H42Z', 'sky');
  else { for (let i = 0; i < 5; i++) o += c.p(`M${4 + i * 23} 56Q${2 + i * 23} 40 ${12 + i * 23} 40Q${22 + i * 23} 40 ${20 + i * 23} 56Z`, 'sky', { sw: 1.6 }); for (let i = 0; i < 4; i++) o += c.l(`M${21 + i * 23} 52H${26 + i * 23}`, 'line', 1.8); o += c.p('M30 42Q36 18 60 14Q84 18 90 42Q76 32 60 34Q44 32 30 42Z', 'sky'); }
  return o + c.e(60, 26, 9, 6.5, c.dk('sky', 0.35), { sw: 1.4 });
}

const nephron = (c, active) => {
  const seg = [['M41 30C52 22 44 10 56 10S62 26 70 24S74 10 84 14S86 34 74 36', 'gold', 'pt'], ['M74 36V60', 'gold', 'pt'], ['M74 60V84C74 100 88 100 88 84V66', 'tan', 'thin'], ['M88 66V42', 'plum', 'tal'], ['M88 42C88 30 96 24 99 34S104 44 108 38', 'green', 'dct'], ['M108 38V110', 'blue', 'cd']];
  let o = ''; for (const [d, color, id] of seg) { const w = id === 'thin' ? 4.5 : 8; o += c.l(d, 'ink', w + 3); } for (const [d, color, id] of seg) { const w = id === 'thin' ? 4.5 : 8; o += c.l(d, active && active !== id ? 'head' : color, w); }
  return o + c.e(26, 34, 18, 18, 'cream') + c.l('M18 30Q24 20 28 30T36 30M18 38Q22 46 27 38T36 39M20 34H33', 'red', 4) + c.l('M4 28H12M4 40H12', 'red', 4);
};

/** Triple helix of three chains. */
export function tripleHelix(c, y, x0, x1, bad = false, k = 1) {
  const colors = ['teal', 'purple', 'orange']; const runs = []; const N = 160;
  const turns = (x1 - x0) * 0.115;
  for (let j = 0; j < 3; j++) {
    let run = null;
    for (let i = 0; i <= N; i++) {
      const u = i / N; const ph = u * turns + (j * 2 * Math.PI) / 3; const front = Math.cos(ph) > 0;
      const mess = bad && u > 0.3 && u < 0.78 ? Math.sin(((u - 0.3) / 0.48) * Math.PI) : 0;
      const pt = `${(x0 + (x1 - x0) * u).toFixed(1)} ${(y + Math.sin(ph) * 6 * k * (1 - mess * 0.5) + mess * (j - 1) * 20).toFixed(1)}`;
      if (!run || run.front !== front) { if (run) run.d += `L${pt}`; run = { front, color: colors[j], d: `M${pt}` }; runs.push(run); } else run.d += `L${pt}`;
    }
  }
  return runs.sort((a, b) => a.front - b.front).map((q) => c.l(q.d, 'ink', 6.4 * k, { cap: 'butt' }) + c.l(q.d, q.front ? q.color : c.dk(q.color, 0.25), 3.8 * k)).join('');
}
const nc1 = (c, x, y, r = 8.5) => c.ball(x - r * 0.7, y - r * 0.75, r, 'teal') + c.ball(x - r * 0.7, y + r * 0.75, r, 'orange') + c.ball(x + r * 0.55, y, r, 'purple');

export const KIDNEY_ICONS = [
  { id: 'kidney', title: 'Kidney, cut open', tags: ['organ'], draw: (c) => kidney(c) },
  { id: 'kidney-fibrotic', title: 'Scarred kidney (CKD)', tags: ['organ', 'fibrosis', 'ckd'], draw: (c) => c.g('translate(8 8) scale(.88)', kidney(c, { cortex: c.lt('brown', 0.3), medulla: 'brown', extra: [[84, 33, 7, 4, 40], [97, 62, 4, 8, 10], [84, 92, 7, 4, -35], [62, 24, 3.6, 6, 10]].map(([x, y, a, b, t]) => c.g(`translate(${x} ${y}) rotate(${t})`, c.e(0, 0, a, b, 'cream', { sw: 1.3 }))).join('') })) },
  { id: 'kidney-nephrectomy', title: 'Unilateral nephrectomy', tags: ['surgery', 'mouse model'], draw: (c) => c.g('translate(58 18) scale(.56 .72)', c.p(KIDNEY, 'rose') + c.hi('M68 15Q82 15 92 29Q80 20 66 20Z', 0.5)) + c.g('translate(62 18) scale(-.56 .72)', `<path d="${KIDNEY}" fill="none" stroke="${c.T.line}" stroke-width="2.6" stroke-dasharray="6 6"/>`) + c.l('M22 40L44 78M44 40L22 78', 'red', 5) },
  { id: 'nephron', title: 'Nephron', tags: ['segments'], draw: (c) => nephron(c) },
  { id: 'nephron-proximal', title: 'Nephron, proximal tubule marked', tags: ['segments'], draw: (c) => nephron(c, 'pt') },
  { id: 'nephron-tal', title: 'Nephron, thick ascending limb marked', tags: ['segments'], draw: (c) => nephron(c, 'tal') },
  { id: 'nephron-dct', title: 'Nephron, distal tubule marked', tags: ['segments'], draw: (c) => nephron(c, 'dct') },
  { id: 'glomerulus', title: 'Glomerulus', tags: ['filtration', 'sieving'], draw: (c) => c.l('M34 6L48 34M86 6L72 34', 'ink', 13) + c.l('M34 6L48 34', 'red', 9) + c.l('M86 6L72 34', c.dk('red', 0.2), 9) + c.p('M42 26Q60 34 78 26Q108 38 106 68Q102 96 74 100V114H46V100Q18 96 14 68Q12 38 42 26Z', 'cream') + loops(c, 'red') + c.e(60, 62, 9, 18, 'plum', { sw: 1.5 }) },
  { id: 'filtration-barrier', title: 'Filtration barrier', tags: ['gbm', 'podocyte', 'endothelium'], draw: (c) => barrier(c) },
  { id: 'podocyte', title: 'Podocyte', tags: ['cell', 'foot processes'], draw: (c) => { const arms = [[-1, 0], [1, 0], [-1, 1], [1, 1]]; let d = ''; let feet = ''; for (const [s, k] of arms) { const x = 60 + s * (k ? 24 : 46); const y = k ? 94 : 80; d += `M60 48Q${60 + s * (k ? 12 : 38)} ${k ? 66 : 50} ${x} ${y}`; for (const q of [-1.5, -0.5, 0.5, 1.5]) feet += `M${x} ${y - 6}Q${x + q * 4} ${y + 2} ${x + q * 6.5} ${y + 14}`; } return c.l(feet, 'ink', 6.5) + c.l(d, 'ink', 14) + c.p('M60 18C86 18 92 34 86 48C80 62 40 62 34 48C28 34 34 18 60 18Z', 'sky') + c.l(d, 'sky', 10) + c.l(feet, 'sky', 3.2) + c.e(60, 38, 15, 11, c.dk('sky', 0.35), { sw: 1.6 }) + c.hi('M40 32Q46 23 60 22Q48 28 44 36Z', 0.5); } },
  { id: 'mesangial-cell', title: 'Mesangial cell', tags: ['cell', 'glomerulus'], draw: (c) => c.p('M60 34C70 28 74 12 88 12C90 26 80 36 84 48C94 54 108 50 112 62C100 72 90 64 82 72C82 86 92 94 86 106C72 106 72 90 60 86C48 90 46 104 32 104C28 92 40 84 38 72C28 66 14 70 8 58C20 48 30 56 38 48C40 36 30 26 34 14C48 12 50 28 60 34Z', 'plum') + c.e(60, 60, 14, 11, c.dk('plum', 0.35), { sw: 1.6 }) + c.l('M44 52L52 47M74 72L80 66M44 74L50 78', c.lt('plum', 0.5), 2) },
  { id: 'endothelial-cell', title: 'Fenestrated endothelial cell', tags: ['cell', 'glomerulus'], draw: (c) => c.p('M4 60Q28 58 40 46Q60 32 80 46Q92 58 116 60V76Q60 72 4 76Z', 'rose') + c.e(60, 54, 15, 9, c.dk('rose', 0.35), { sw: 1.6 }) + [12, 22, 32, 88, 98, 108].map((x) => c.e(x, 68, 2.8, 5, 'page', { sw: 1.4 })).join('') },
  cell('cell-proximal', 'Proximal tubule cell', { color: 'gold', height: 62, brush: true, mitos: 10, infold: true }, ['brush border']),
  cell('cell-thin-limb', 'Thin limb cell', { color: 'tan', height: 22 }),
  cell('cell-tal', 'Thick ascending limb cell', { color: 'plum', height: 56, mitos: 10, infold: true, cilium: true }, ['mtal']),
  cell('cell-dct', 'Distal convoluted tubule cell', { color: 'green', height: 54, mitos: 10, infold: true }),
  cell('cell-principal', 'Collecting duct principal cell', { color: 'sky', height: 46, mitos: 3, cilium: true, dots: 'blue' }, ['aqp2', 'enac']),
  { ...cell('cell-intercalated', 'Collecting duct intercalated cell', { color: 'teal', height: 56, mitos: 8, dots: 'rose' }, ['acid-base']) },
  { id: 'tubule-segments', title: 'Isolated tubule segments', tags: ['sieving', 'isolation'], draw: (c) => [['M10 30Q26 16 40 30T66 26', 'gold', 13], ['M18 62L52 52', 'plum', 11], ['M70 48Q80 38 88 48T108 48', 'green', 10], ['M14 94L46 84', 'orange', 9], ['M64 78L108 70', 'blue', 12]].map(([d, k, w]) => c.l(d, 'ink', w + 3.6, { cap: 'butt' }) + c.l(d, k, w) + c.l(d, c.lt(k, 0.45), w * 0.3)).join('') + c.e(84, 99, 13, 12, 'cream') + c.l('M76 96Q82 88 86 96T92 99M77 102Q84 108 90 103', 'red', 3.4) },
  { id: 'kim-1', title: 'KIM-1 on an injured tubule cell', tags: ['biomarker', 'injury', 'aki'], draw: (c) => c.membrane(92) + [30, 60, 90].map((x) => c.r(x - 3, 58, 6, 48, 3, 'orange', { sw: 1.5 }) + [64, 54, 44].map((y, i) => c.ball(x + (i % 2 ? 4 : -4), y, 5, c.lt('orange', 0.3))).join('') + c.p(`M${x - 9} 40Q${x - 10} 20 ${x} 19T${x + 9} 40Q${x} 46 ${x - 9} 40Z`, 'red')).join('') },
  { id: 'ngal', title: 'NGAL', basis: 'schematic', tags: ['biomarker', 'injury', 'lipocalin'], draw: (c) => c.p('M24 42Q24 22 60 22T96 42L88 88Q84 102 60 102T32 88Z', 'teal') + [0, 1, 2, 3, 4].map((i) => c.l(`M${35 + i * 12.5} ${44 + (i % 4 ? 5 : 0)}L${39 + i * 10.5} 92`, c.lt('teal', 0.4), 6)).join('') + c.e(60, 40, 27, 10, c.dk('teal', 0.45), { sw: 1.6 }) + c.ball(60, 38, 8, 'red', 'Fe', 9) },
  { id: 'albumin', title: 'Albumin', basis: 'schematic', tags: ['proteinuria', 'plasma protein'], draw: (c) => c.p('M60 20Q78 12 88 28Q104 40 96 60Q108 78 94 92Q78 104 66 92Q60 84 54 92Q42 104 26 92Q12 78 24 60Q16 40 32 28Q42 12 60 20Z', 'gold') + c.sh('M60 20Q78 12 88 28Q104 40 96 60Q108 78 94 92Q78 104 66 92Q60 84 60 60Z') + c.l('M36 44Q48 50 60 40T86 44M34 72Q46 62 58 70T86 72', c.dk('gold', 0.35), 2) + c.hi('M32 38Q38 26 50 25Q40 33 37 45Z', 0.5) },
  { id: 'albuminuria', title: 'Albumin crossing a leaky filter', tags: ['proteinuria', 'acr'], draw: (c) => c.p('M4 52H42V68H4Z', 'gold') + c.p('M78 52H116V68H78Z', 'gold') + [[22, 24], [46, 16], [96, 22], [72, 30]].map(([x, y]) => c.e(x, y, 11, 8, 'orange')).join('') + c.e(60, 60, 11, 8, 'orange') + c.arrow([[60, 74], [60, 92]], 'line', 3.5, 9) + c.e(60, 104, 11, 8, 'orange') },
  { id: 'fibrosis', title: 'Interstitial fibrosis', tags: ['collagen', 'ckd', 'trichrome'], draw: (c) => { const wave = (y, p) => `M4 ${y}Q18 ${y - 9 * p} 32 ${y}T60 ${y}T88 ${y}T116 ${y}`; return [26, 44, 62, 80, 98].map((y, i) => c.l(wave(y, i % 2 ? 1 : -1), 'ink', 8) + c.l(wave(y, i % 2 ? 1 : -1), 'blue', 5) + c.l(wave(y, i % 2 ? 1 : -1), c.lt('blue', 0.5), 1.4)).join('') + c.p('M28 62Q46 48 60 50T92 62Q74 76 60 74T28 62Z', 'rose') + c.e(60, 62, 10, 6.5, c.dk('rose', 0.4), { sw: 1.5 }); } },
  ...TRANSPORT_ICONS.filter((i) => !['glp1-receptor', 'upr-sensors'].includes(i.id)),
];

export const ALPORT_ICONS = [
  { id: 'collagen-iv', title: 'Collagen IV α3α4α5 protomer', basis: 'schematic', tags: ['gbm', 'col4a5', 'triple helix'], draw: (c) => c.g('rotate(-28 60 60)', tripleHelix(c, 60, 4, 96) + nc1(c, 103, 60)) },
  { id: 'collagen-iv-misfolded', title: 'Misfolded collagen IV', basis: 'schematic', tags: ['missense', 'col4a5', 'er stress'], draw: (c) => c.g('rotate(-28 60 60)', tripleHelix(c, 60, 4, 96, true) + nc1(c, 103, 60)) },
  { id: 'nc1-hexamer', title: 'Collagen IV NC1 hexamer', basis: 'schematic', tags: ['gbm', 'crosslink'], draw: (c) => c.g('translate(-9 0)', tripleHelix(c, 60, 10, 42, false, 0.9)) + c.g('translate(129 0) scale(-1 1)', tripleHelix(c, 60, 10, 42, false, 0.9)) + [[47, 46, 'teal'], [47, 74, 'orange'], [73, 46, 'orange'], [73, 74, 'teal']].map(([x, y, k]) => c.ball(x, y, 14, k)).join('') + c.ball(43, 60, 12, 'purple') + c.ball(77, 60, 12, 'purple') + c.l('M60 32V88', 'line', 2, { dash: '3 5' }) },
  { id: 'collagen-network', title: 'Collagen IV network', basis: 'schematic', tags: ['gbm'], draw: (c) => { let o = ''; const P = [[20, 26], [60, 18], [100, 26], [14, 62], [60, 60], [106, 62], [20, 98], [60, 102], [100, 98]]; for (const [a, b] of [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8], [0, 4], [4, 8]]) o += c.l(`M${P[a].join(' ')}L${P[b].join(' ')}`, 'ink', 6.5) + c.l(`M${P[a].join(' ')}L${P[b].join(' ')}`, 'teal', 3.6); return o + P.map(([x, y]) => c.ball(x, y, 7.5, 'orange')).join(''); } },
  { id: 'gbm-alport', title: 'Alport filtration barrier: split GBM, effaced foot process', tags: ['gbm', 'podocyte', 'disease'], draw: (c) => barrier(c, true) },
  { id: 'rough-er', title: 'Rough ER', tags: ['organelle', 'secretory pathway'], draw: (c) => [24, 46, 68, 90].map((y, i) => { const a = i % 2 ? 24 : 12; const b = i % 2 ? 112 : 102; return c.p(`M${a} ${y}Q${a} ${y - 7} ${a + 10} ${y - 7}H${b - 10}Q${b} ${y - 7} ${b} ${y}T${b - 10} ${y + 7}H${a + 10}Q${a} ${y + 7} ${a} ${y}Z`, 'teal') + c.hi(`M${a + 8} ${y - 3.5}H${b - 14}V${y - 1.5}H${a + 8}Z`) + [0, 1, 2, 3, 4, 5].map((k) => c.ball(a + 13 + k * 12.6, y - 10, 3.4, 'plum')).join(''); }).join('') },
  { id: 'er-stress', title: 'Stressed ER, swollen with misfolded protein', tags: ['upr', 'proteostasis', 'podocyte'], draw: (c) => [34, 84].map((y, i) => c.p(`M8 ${y}Q10 ${y - 24} 60 ${y - 22}T112 ${y}Q110 ${y + 24} 60 ${y + 21}T8 ${y}Z`, 'teal') + c.p(`M17 ${y}Q20 ${y - 14} 60 ${y - 13}T103 ${y}Q100 ${y + 14} 60 ${y + 12}T17 ${y}Z`, c.lt('teal', 0.7), { sw: 1.4 }) + [34, 60, 86].map((x, k) => c.l(`M${x - 9} ${y + 3}c2 -11 8 -9 7 -2s6 7 6 -1s5 -5 5 2`, 'red', 2.8)).join('') + [30, 50, 70, 90].map((x) => c.ball(x, y - (x === 30 || x === 90 ? 23 : 25), 3, 'plum')).join('')).join('') },
  { id: 'golgi', title: 'Golgi apparatus', tags: ['organelle', 'secretory pathway'], draw: (c) => [0, 1, 2, 3].map((i) => c.l(`M${22 + i * 4} ${30 + i * 15}Q60 ${50 + i * 15} ${98 - i * 4} ${30 + i * 15}`, 'ink', 13) + c.l(`M${22 + i * 4} ${30 + i * 15}Q60 ${50 + i * 15} ${98 - i * 4} ${30 + i * 15}`, i % 2 ? 'gold' : 'orange', 9.5)).join('') + [[18, 60], [102, 72], [24, 92], [98, 100], [60, 108]].map(([x, y]) => c.ball(x, y, 6, 'gold')).join('') },
  { id: 'chaperone', title: 'Chaperone holding a client protein', basis: 'schematic', tags: ['bip', 'proteostasis', 'tudca', 'pba'], draw: (c) => c.p('M18 56Q10 28 38 20Q62 14 66 32Q56 34 50 44Q44 58 54 70Q64 78 78 70Q92 62 88 46Q106 44 108 64Q108 94 78 102Q30 108 18 56Z', 'sky') + c.sh('M54 70Q64 78 78 70Q92 62 88 46Q106 44 108 64Q108 94 78 102Q60 104 46 98Q70 92 54 70Z') + c.l('M58 50C60 36 72 38 68 50S76 64 80 52S88 36 78 34', 'red', 4) },
  { id: 'proteasome', title: 'Proteasome', basis: 'schematic', tags: ['erad', 'degradation'], draw: (c) => c.l('M60 4q-12 6 0 10t-2 10', 'red', 4) + c.p('M32 28Q60 14 88 28L82 42H38Z', 'plum') + c.p('M32 100Q60 114 88 100L82 86H38Z', 'plum') + [42, 53, 64, 75].map((y, i) => c.r(36, y, 48, 11, 5, i === 1 || i === 2 ? 'rose' : 'purple') + c.l(`M52 ${y + 1}V${y + 10}M68 ${y + 1}V${y + 10}`, 'ink', 1.4)).join('') },
  TRANSPORT_ICONS.find((i) => i.id === 'upr-sensors'),
  { id: 'nucleus', title: 'Nucleus', tags: ['organelle'], draw: (c) => c.e(60, 60, 50, 46, 'purple') + c.e(60, 60, 43, 39, c.lt('purple', 0.55), { sw: 1.5 }) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4 + 0.3; return c.ball(60 + 46.5 * Math.cos(a), 60 + 42.5 * Math.sin(a), 4, 'gold'); }).join('') + c.l('M34 52q8 -14 16 -4t14 -8t14 10M36 78q10 8 18 -2t20 8', 'purple', 4.5) + c.e(74, 66, 12, 11, 'plum', { sw: 1.6 }) },
  { id: 'dna-variant', title: 'DNA with a missense variant', tags: ['genetics', 'col4a5', 'x-linked'], draw: (c) => { let a = ''; let b = ''; let r = ''; for (let i = 0; i <= 60; i++) { const y = 6 + i * 1.8; const s = Math.sin(i * 0.21); a += `${i ? 'L' : 'M'}${(60 + 24 * s).toFixed(1)} ${y}`; b += `${i ? 'L' : 'M'}${(60 - 24 * s).toFixed(1)} ${y}`; if (i % 5 === 2 && Math.abs(s) > 0.35 && i !== 22) r += `M${(60 + 23 * s).toFixed(1)} ${y}L${(60 - 23 * s).toFixed(1)} ${y}`; } const y = 6 + 22 * 1.8; return c.l(r, 'shadow', 3.4) + c.l(`M37 ${y}H83`, 'red', 6) + c.l(a, 'ink', 8) + c.l(a, 'teal', 5) + c.l(b, 'ink', 8) + c.l(b, 'blue', 5) + c.arrow([[112, y], [90, y]], 'red', 4, 10); } },
  { id: 'cochlea', title: 'Cochlea', tags: ['hearing', 'alport'], draw: (c) => { let d = ''; for (let i = 0; i <= 130; i++) { const t = i / 130; const a = t * 5 * Math.PI - 0.4; const r = 42 * (1 - t * 0.84); d += `${i ? 'L' : 'M'}${(64 + r * Math.cos(a)).toFixed(1)} ${(62 + r * Math.sin(a)).toFixed(1)}`; } return c.l('M102 46Q108 26 98 10', 'ink', 17) + c.l(d, 'ink', 17) + c.l('M102 46Q108 26 98 10', 'tan', 13) + c.l(d, 'tan', 13) + c.l(d, c.lt('tan', 0.6), 3) + c.l('M30 92Q18 100 8 112', 'gold', 7); } },
  { id: 'eye', title: 'Eye with lens', tags: ['ocular', 'alport', 'lenticonus'], draw: (c) => c.e(66, 60, 46, 46, 'paper') + c.p('M29 33Q4 60 29 87Q36 60 29 33Z', 'sky') + c.l('M30 34Q42 40 42 48M30 86Q42 80 42 72', 'blue', 6) + c.e(42, 60, 8, 14, c.lt('sky', 0.5)) + c.l('M60 18A42 42 0 1 1 60 102', 'rose', 5) + c.l('M108 68L118 72', 'ink', 11) + c.l('M107 68L118 72', 'gold', 7.5) },
  { id: 'halotag', title: 'Tagged reporter protein', basis: 'schematic', tags: ['halotag', 'imaging', 'assay'], draw: (c) => c.p('M16 70Q10 44 34 38Q58 34 62 56Q66 84 42 90Q22 92 16 70Z', 'slate') + c.l('M61 62Q68 70 74 62', 'ink', 6) + c.l('M61 62Q68 70 74 62', 'slate', 3) + c.p('M74 42Q92 30 106 44Q112 62 102 76Q88 84 76 74Q68 58 74 42Z', 'green') + c.l('M90 22V12M110 30L117 22M70 28L64 20', 'green', 4) + c.ball(90, 57, 9, 'gold') },
  { id: 'capsule', title: 'Drug capsule', tags: ['treatment', 'tudca', 'pba', 'gliflozin', 'raas'], draw: (c) => c.g('rotate(-38 60 60)', c.p('M60 40H88A20 20 0 0 1 88 80H60Z', 'paper') + c.p('M60 40H32A20 20 0 0 0 32 80H60Z', 'teal') + c.hi('M30 45H84Q90 46 94 50Q60 49 24 52Q26 47 30 45Z', 0.5)) },
  { id: 'tablet', title: 'Tablet', tags: ['treatment', 'drug'], draw: (c) => c.p('M18 56V68C18 84 102 84 102 68V56Z', c.dk('paper', 0.15)) + c.e(60, 56, 42, 22, 'paper') + c.l('M34 44L86 68', 'shadow', 3) },
  { id: 'lentivirus', title: 'Lentivirus', tags: ['gene delivery', 'vector'], draw: (c) => { let o = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; o += c.l(`M${60 + 36 * Math.cos(a)} ${60 + 36 * Math.sin(a)}L${60 + 47 * Math.cos(a)} ${60 + 47 * Math.sin(a)}`, 'line', 3) + c.ball(60 + 49 * Math.cos(a), 60 + 49 * Math.sin(a), 5, 'green'); } return o + c.e(60, 60, 38, 38, c.lt('green', 0.6)) + c.p('M46 36H74L84 60L70 88H50L38 62Z', 'teal') + c.l('M54 46q12 6 0 12t12 10t-8 12', 'gold', 4); } },
];
