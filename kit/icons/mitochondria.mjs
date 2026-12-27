/** kit/icons/mitochondria.mjs: traced complexes, organelle views and bioenergetic events. */
import { proteinShape, PROTEIN_COLORS } from '../proteins.mjs';
import { darker } from './soft.mjs';
import { MITO_CARRIER_ICONS } from './membrane-proteins.mjs';

/** A traced protein fitted to the icon, with its membrane when it has one. */
function traced(id, title, name, o = {}) {
  return { id, title, basis: 'structure', tags: ['protein', ...(o.tags ?? [])], draw: (c) => {
    const probe = proteinShape({ name, scale: 1 }); const { left, right, top, bottom } = probe.box;
    const k = Math.min((o.membrane ? 92 : 100) / (right - left), 106 / (bottom - top), 1.6); const y = 60 - ((top + bottom) / 2) * k; const x = 60 - ((left + right) / 2) * k;
    const half = Math.max(5, 19 * k);
    const mem = o.membrane ? c.membrane(y, [[x + probe.box.beltLeft * k, x + probe.box.beltRight * k]], { half }) : '';
    return mem + proteinShape({ name, id: `i-${id}`, x, y, scale: k, color: c.lt(o.color ?? PROTEIN_COLORS[name], c.theme === 'dark' ? 0.14 : 0), parts: o.parts ?? {}, ink: darker(c.lt(o.color ?? PROTEIN_COLORS[name], 0), 0.55), line: 1 }).svg;
  } };
}

const OUTER = 'M12 62C10 34 30 22 58 22S110 34 109 60S88 97 60 97S14 92 12 62Z';
function mito(c, stress = false) {
  const body = stress ? 'M16 62C14 36 34 22 60 22S106 36 105 61S86 98 60 98S18 90 16 62Z' : OUTER;
  const cut = 'M20 62C18 40 36 30 58 30S102 41 101 60S83 89 60 89S22 85 20 62Z';
  const matrix = c.theme === 'dark' ? '#f0c9a2' : '#f8dcc0';
  const folds = stress ? [[38, 1, 20], [58, -1, 17], [80, 1, 22]] : [[31, 1, 33], [42, -1, 42], [54, 1, 44], [66, -1, 44], [78, 1, 42], [89, -1, 31]];
  let cr = '';
  for (const [x, s, h] of folds) { const y0 = s > 0 ? 29 : 90; cr += c.p(`M${x - 3.6} ${y0}V${y0 + s * (h - 4)}Q${x} ${y0 + s * (h + 3)} ${x + 3.6} ${y0 + s * (h - 4)}V${y0}`, 'orange', { sw: 1.5 }); }
  return c.p(body, 'orange') + c.hi('M22 44C28 32 42 26 58 26C44 30 32 36 26 48Z', 0.4) + `<clipPath id="m${stress ? 2 : 1}${c.theme}"><path d="${cut}"/></clipPath>` + c.p(cut, matrix, { sw: 1.5 }) + `<g clip-path="url(#m${stress ? 2 : 1}${c.theme})">${cr}</g>` + c.l(cut, 'ink', 1.5) + (stress ? '' : c.e(49, 80, 1.6, 1.6, 'ink', { sw: 0 }) + c.e(72, 38, 1.6, 1.6, 'ink', { sw: 0 }));
}

const enzyme = (color, label, tails) => (c) => c.p('M30 50C28 28 48 20 64 22C86 22 98 40 92 60C96 82 78 98 58 96C36 98 24 78 30 50Z', color) + c.p('M92 48Q70 46 72 60T92 70', c.dk(color, 0.35), { sw: 1.6 }) + c.hi('M37 48Q40 32 56 29Q44 38 43 54Z') + c.t(51, 66, label, 15, '#ffffff') + (tails?.(c) ?? '');

const cofactor = (color, label, electron) => (c) => c.r(14, 38, 78, 44, 22, color) + c.hi('M24 52Q28 44 42 44H74Q80 44 84 49Q66 47 44 48Q30 49 24 52Z') + c.t(53, 67, label, label.length > 6 ? 16 : 20, '#ffffff') + (electron ? c.ball(94, 44, 10, 'gold', 'e⁻', 11, '#1f2428') + c.ball(98, 74, 10, 'gold', 'e⁻', 11, '#1f2428') : '');

const lipidPE = (c, x, y, s, color) => c.l(`M${x - 4} ${y}Q${x - 7} ${y + s * 16} ${x - 4} ${y + s * 32}M${x + 4} ${y}Q${x + 7} ${y + s * 16} ${x + 3} ${y + s * 32}`, 'tail', 2.4) + c.ball(x, y, 8, color);

export const MITO_ICONS = [
  { id: 'mitochondrion', title: 'Mitochondrion', tags: ['organelle', 'cristae'], draw: (c) => mito(c) },
  { id: 'mitochondrion-damaged', title: 'Damaged mitochondrion (swollen, few cristae)', tags: ['organelle', 'disease'], draw: (c) => mito(c, true) },
  { id: 'chloroplast', title: 'Chloroplast', tags: ['organelle', 'photosynthesis', 'thylakoid', 'grana', 'bioenergetics', 'energy cascade'] },
  { id: 'crista', title: 'Crista with ATP synthase rows', tags: ['membrane', 'ultrastructure'], draw: (c) => {
    const d = 'M8 106H36V38Q36 14 60 14T84 38V106H112';
    let out = c.l(d, 'ink', 13) + c.l(d, 'orange', 9.5) + c.l(d, c.lt('orange', 0.5), 2.2);
    for (const [x, y, a] of [[60, 14, 0], [42, 23, -45], [78, 23, 45], [36, 46, -90], [84, 46, 90]]) out += c.g(`translate(${x} ${y}) rotate(${a})`, c.r(-1.8, -9, 3.6, 7, 1, 'blue', { sw: 1.2 }) + c.e(0, -10.5, 6, 4.6, 'blue', { sw: 1.4 }));
    return out + [66, 84].map((y) => c.e(36, y, 6, 5, 'slate', { sw: 1.4 }) + c.e(84, y, 6, 5, 'slate', { sw: 1.4 })).join('');
  } },
  traced('complex-i', 'Complex I', 'complexI', { membrane: true, tags: ['etc', 'nadh dehydrogenase'] }),
  traced('complex-ii', 'Complex II', 'complexII', { membrane: true, tags: ['etc', 'succinate dehydrogenase'] }),
  traced('complex-iii', 'Complex III dimer', 'complexIII', { membrane: true, tags: ['etc', 'cytochrome bc1'] }),
  traced('complex-iv', 'Complex IV', 'complexIV', { membrane: true, tags: ['etc', 'cytochrome c oxidase'] }),
  traced('atp-synthase', 'ATP synthase', 'atpSynthase', { membrane: true, tags: ['complex v', 'etc'] }),
  { ...traced('supercomplex', 'Respiratory supercomplex I + III₂ + IV', 'supercomplex', { membrane: true, tags: ['respirasome', 'etc'], parts: { complexIII: '#8d94c4', complexIV: '#a883bb' } }) },
  { id: 'atp-synthase-dimer', title: 'ATP synthase dimer', basis: 'schematic', tags: ['cristae', 'complex v'], draw: (c) => {
    // Heads point into the matrix and lean apart; the a-subunit sides meet at the ridge.
    const one = (flip) => c.g(`translate(${flip ? 73 : 47} 87) rotate(${flip ? 32 : -32}) scale(1 -1)`, proteinShape({ name: 'atpSynthase', id: `i-dimer-${flip}`, x: 0, scale: 0.4, flip, color: c.lt('blue', c.theme === 'dark' ? 0.1 : 0), ink: darker(c.lt('blue', 0), 0.55), line: 1 }).svg);
    return c.g('translate(10 8) scale(.83)', c.l('M6 116Q60 60 114 116', 'ink', 15) + c.l('M6 116Q60 60 114 116', 'head', 12) + c.l('M6 116Q60 60 114 116', 'tail', 3) + one(false) + one(true));
  } },
  traced('cytochrome-c', 'Cytochrome c', 'cytochromeC', { tags: ['etc', 'electron carrier'] }),
  { id: 'coenzyme-q', title: 'Coenzyme Q', tags: ['ubiquinone', 'electron carrier'], draw: (c) => c.l('M42 60L52 54L62 62L72 54L82 62L92 54L102 62L112 54', 'brown', 4) + c.p('M14 44L30 34.5L46 44V63L30 72.5L14 63Z', 'gold') + c.hi('M19 47L30 40L36 43.5L24 51Z', 0.5) + c.l('M30 34V24M30 73V83', 'line', 3) + c.ball(30, 18, 8, 'red', 'O', 10) + c.ball(30, 89, 8, 'red', 'O', 10) },
  traced('vdac', 'VDAC', 'vdac', { membrane: true, tags: ['outer membrane', 'porin'] }),
  traced('ant-cytosol', 'ADP/ATP carrier, open to the cytosol', 'antCytosolOpen', { membrane: true, tags: ['ant', 'carboxyatractyloside'] }),
  traced('ant-matrix', 'ADP/ATP carrier, open to the matrix', 'antMatrixOpen', { membrane: true, tags: ['ant', 'bongkrekic acid'] }),
  traced('creatine-kinase', 'Muscle creatine kinase dimer', 'creatineKinase', { tags: ['ck clamp', 'cytosol'] }),
  traced('creatine-kinase-octamer', 'Mitochondrial creatine kinase octamer', 'creatineKinaseOctamer', { tags: ['intermembrane space'] }),
  ...MITO_CARRIER_ICONS,
  { id: 'nnt', title: 'Transhydrogenase (NNT)', tags: ['nadph', 'redox'], draw: (c) => c.membrane(40, [[40, 80]]) + c.p('M42 22Q60 14 78 22Q82 40 77 56Q92 62 88 82Q80 102 60 94Q40 102 32 82Q28 62 43 56Q38 40 42 22Z', 'teal') + c.sh('M60 18Q72 17 78 22Q82 40 77 56Q92 62 88 82Q80 102 60 94Z') + c.arrow([[60, 6], [60, 48]], '#ffffff', 3, 8) + c.t(60, 78, 'NNT', 14, '#ffffff') },
  { id: 'cpt1', title: 'Carnitine palmitoyltransferase (CPT1)', tags: ['fatty acid oxidation', 'outer membrane'], draw: (c) => c.membrane(78, [[42, 54], [66, 78]]) + c.r(43, 56, 9, 42, 4, 'gold') + c.r(67, 56, 9, 42, 4, 'gold') + c.p('M28 40Q28 14 60 14T92 40Q92 62 60 62T28 40Z', 'gold') + c.hi('M35 38Q38 22 56 20Q44 27 42 42Z') + c.t(60, 44, 'CPT1', 14, '#1f2428') },
  { id: 'tca-cycle', title: 'TCA cycle', tags: ['citrate cycle', 'matrix'], draw: (c) => { let o = ''; const R = 40; const pt = (a, r = R) => [60 + r * Math.cos(a), 60 + r * Math.sin(a)]; for (let i = 0; i < 4; i++) { const a = -1.2 + i * Math.PI / 2; const b = a + 0.98; const p1 = pt(a); const p2 = pt(b); o += c.arrow([p1, pt((a + b) / 2, R * 1.13), p2], ['teal', 'blue', 'purple', 'orange'][i], 6, 12); } for (let i = 0; i < 4; i++) { const [x, y] = pt(-Math.PI / 2 + 0.07 + i * Math.PI / 2); o += c.ball(x, y, 7.5, ['gold', 'teal', 'blue', 'purple'][i]); } return o + c.t(60, 66, 'TCA', 18); } },
  { id: 'nadh', title: 'NADH', tags: ['electron donor', 'complex i'], draw: cofactor('blue', 'NADH', true) },
  { id: 'fadh2', title: 'FADH₂', tags: ['electron donor', 'complex ii'], draw: cofactor('teal', 'FADH₂', true) },
  { id: 'acetyl-coa', title: 'Acetyl-CoA', tags: ['tca', 'substrate'], draw: (c) => c.l('M30 60H52', 'line', 4) + c.ball(22, 60, 9, 'slate') + c.ball(40, 60, 9, 'slate') + c.l('M40 52V38', 'line', 4) + c.ball(40, 34, 7.5, 'red') + c.ball(56, 60, 8.5, 'gold', 'S', 10, '#1f2428') + c.r(64, 42, 48, 36, 12, 'purple') + c.hi('M70 52Q72 47 80 47H100Q84 49 70 52Z') + c.t(88, 66, 'CoA', 15, '#ffffff') },
  { id: 'cardiolipin', title: 'Cardiolipin', basis: 'schematic', tags: ['lipid', 'inner membrane', 'tafazzin'], draw: (c) => c.l('M46 30H74', 'line', 5) + c.l('M36 40Q26 70 30 106M44 40Q44 70 40 106M76 40Q76 70 80 106M84 40Q94 70 90 106', 'ink', 6.4) + c.l('M36 40Q26 70 30 106M44 40Q44 70 40 106M76 40Q76 70 80 106M84 40Q94 70 90 106', 'gold', 3.6) + c.ball(40, 30, 13, 'orange', 'P', 14) + c.ball(80, 30, 13, 'orange', 'P', 14) + c.ball(60, 24, 7, 'slate') },
  { id: 'phosphatidylethanolamine', title: 'Phosphatidylethanolamine (PE)', basis: 'schematic', tags: ['lipid', 'psd'], draw: (c) => c.l('M54 44Q44 74 48 110M66 44Q76 74 72 110', 'ink', 7) + c.l('M54 44Q44 74 48 110M66 44Q76 74 72 110', 'gold', 4) + c.ball(60, 38, 13, 'orange', 'P', 14) + c.ball(60, 16, 10, 'blue', 'N', 12) },
  { id: 'lipid-bilayer', title: 'Lipid bilayer', tags: ['membrane'], draw: (c) => { let o = ''; for (let i = 0; i < 6; i++) o += lipidPE(c, 14 + i * 18.4, 28, 1, 'orange') + lipidPE(c, 14 + i * 18.4, 94, -1, 'orange'); return o; } },
  { id: 'mtdna', title: 'Mitochondrial DNA', tags: ['genome', 'aging'], draw: (c) => { let a = ''; let b = ''; let rungs = ''; const N = 144; for (let i = 0; i <= N; i++) { const t = (i / N) * 2 * Math.PI; const w = 6 * Math.sin(t * 9); const p = (r) => `${(60 + r * Math.cos(t)).toFixed(1)} ${(60 + r * Math.sin(t)).toFixed(1)}`; a += (i ? 'L' : 'M') + p(42 + w); b += (i ? 'L' : 'M') + p(42 - w); if (i % 4 === 2 && Math.abs(w) > 2.5) rungs += `M${p(42 + w)}L${p(42 - w)}`; } return c.l(rungs, 'shadow', 1.8) + c.l(a, 'ink', 5.5) + c.l(a, 'teal', 3.2) + c.l(b, 'ink', 5.5) + c.l(b, 'orange', 3.2) + c.t(60, 65, 'mtDNA', 14); } },
  { id: 'proton-leak', title: 'Proton leak', tags: ['uncoupling', 'inner membrane'], draw: (c) => c.membrane(60, [[50, 70]]) + c.l('M60 24V92', 'blue', 4, { dash: '2 8' }) + c.arrow([[60, 84], [60, 104]], 'blue', 4, 11) + [[60, 14], [32, 22], [88, 22], [18, 10], [102, 10]].map(([x, y]) => c.ball(x, y, 8.5, 'blue', 'H⁺', 8.5)).join('') },
  { id: 'electron-leak', title: 'Electron leak to oxygen', tags: ['ros', 'superoxide'], draw: (c) => c.membrane(40, [[22, 60]]) + c.p('M24 20Q40 12 58 20Q62 40 56 60Q40 68 26 60Q20 40 24 20Z', 'slate') + c.hi('M30 24Q36 19 42 21Q34 30 33 44Q27 34 30 24Z') + c.ball(41, 42, 9, 'gold', 'e⁻', 10, '#1f2428') + c.arrow([[50, 50], [78, 58], [80, 82]], 'orange', 4, 11) + c.ball(90, 98, 12, 'orange') + c.ball(70, 98, 12, 'orange') },
  { id: 'membrane-potential', title: 'Membrane potential', tags: ['delta psi', 'proton motive force'], draw: (c) => c.membrane(60) + [20, 47, 73, 100].map((x) => c.l(`M${x - 6} 24H${x + 6}M${x} 18V30`, 'red', 4) + c.l(`M${x - 6} 96H${x + 6}`, 'blue', 4)).join('') },
];
