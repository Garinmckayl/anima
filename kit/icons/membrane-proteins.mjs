/**
 * kit/icons/membrane-proteins.mjs
 * Transporters, channels and receptors. No structure was traced for these: they are topology schematics
 * (which side, which direction, which cargo), and the registry marks them "schematic".
 */
const ION = { Na: ['purple', 'Na', '+'], K: ['teal', 'K', '+'], Cl: ['green', 'Cl', '−'], Ca: ['orange', 'Ca', '2+'], H: ['blue', 'H', '+'], HCO3: ['slate', 'HCO₃', '−'] };

export function cargo(c, kind, x, y, r = 9.5) {
  if (kind === 'glucose') return c.p(`M${x - 9} ${y}L${x - 4.5} ${y - 7.8}H${x + 4.5}L${x + 9} ${y}L${x + 4.5} ${y + 7.8}H${x - 4.5}Z`, 'gold', { sw: 1.3 });
  if (kind === 'water') return c.ball(x - 5.5, y + 4, 3.8, 'paper') + c.ball(x + 5.5, y + 4, 3.8, 'paper') + c.ball(x, y - 1.5, 6.4, 'red');
  if (kind === 'pyruvate') return c.ball(x - 7, y, 4.6, 'slate') + c.ball(x + 7, y, 4.6, 'slate') + c.ball(x, y, 5.4, 'slate');
  if (kind === 'fat') return c.l(`M${x - 9} ${y}q3 -5 6 0t6 0t6 0`, 'brown', 2.4) + c.ball(x - 10, y, 4.4, 'orange');
  const [color, base, mark] = ION[kind]; const size = base.length > 1 ? r * 0.92 : r * 1.15;
  return c.ball(x, y, r, color, c.sup(base, mark, size), size);
}

/**
 * Membrane at mid height with one protein. moves: [cargo, direction 'in' | 'out', column -1..1].
 * The upper side is the lumen or the outside; the lower side is the cell.
 */
export function transporter(c, { color, kind = 'carrier', moves, extra = '' }) {
  const y = 60; const n = moves.length; let out = c.membrane(y, [[38, 82]]);
  const lobe = (s) => `M${60 + s * 3} ${y - 21}C${60 + s * 12} ${y - 29} ${60 + s * 24} ${y - 23} ${60 + s * 23} ${y - 8}C${60 + s * 22} ${y + 2} ${60 + s * 24} ${y + 8} ${60 + s * 22} ${y + 17}C${60 + s * 19} ${y + 27} ${60 + s * 9} ${y + 26} ${60 + s * 3} ${y + 20}C${60 + s * 6} ${y + 8} ${60 + s * 6} ${y - 8} ${60 + s * 3} ${y - 21}Z`;
  if (kind === 'channel') {
    out += c.p(`M50 ${y - 18}H70V${y + 18}H50Z`, c.dk(color, 0.5), { sw: 0 });
    for (const s of [-1, 1]) out += c.p(`M${60 + s * 22} ${y - 22}Q${60 + s * 13} ${y - 27} ${60 + s * 7} ${y - 20}Q${60 + s * 3} ${y} ${60 + s * 7} ${y + 20}Q${60 + s * 13} ${y + 27} ${60 + s * 22} ${y + 22}Q${60 + s * 25} ${y} ${60 + s * 22} ${y - 22}Z`, s < 0 ? color : c.dk(color, 0.16)) + c.hi(`M${60 + s * 18 - 2} ${y - 17}Q${60 + s * 20 - 2} ${y} ${60 + s * 18 - 2} ${y + 14}L${60 + s * 18 + 2} ${y + 12}Q${60 + s * 20 + 2} ${y} ${60 + s * 18 + 2} ${y - 15}Z`);
  } else if (kind === 'pump') {
    out += c.p(`M40 ${y - 17}Q50 ${y - 25} 60 ${y - 19}Q70 ${y - 25} 80 ${y - 17}Q83 ${y} 77 ${y + 15}Q93 ${y + 24} 84 ${y + 36}Q74 ${y + 46} 60 ${y + 38}Q46 ${y + 46} 36 ${y + 36}Q27 ${y + 24} 43 ${y + 15}Q37 ${y} 40 ${y - 17}Z`, color) + c.sh(`M60 ${y - 19}Q70 ${y - 25} 80 ${y - 17}Q83 ${y} 77 ${y + 15}Q93 ${y + 24} 84 ${y + 36}Q74 ${y + 46} 60 ${y + 38}Z`) + c.hi(`M45 ${y - 12}Q50 ${y - 18} 54 ${y - 13}Q52 ${y} 50 ${y + 12}Q44 ${y} 45 ${y - 12}Z`);
  } else out += c.p(lobe(-1), color) + c.p(lobe(1), c.dk(color, 0.16)) + c.hi(`M43 ${y - 13}Q46 ${y - 21} 52 ${y - 18}Q47 ${y - 6} 46 ${y + 8}Q42 ${y - 2} 43 ${y - 13}Z`);
  out += extra;
  moves.forEach(([what, dir, col], i) => {
    const x = 60 + (col ?? (n === 1 ? 0 : -1 + (2 * i) / (n - 1))) * (n > 2 ? 34 : 22);
    const inward = dir === 'in'; const from = inward ? 19 : 101; const inner = 60 + (x - 60) * 0.18;
    const end = inward ? 104 : 16;
    out += c.arrow(inward ? [[x, from + 8], [x + (inner - x) * 0.5, 42], [inner, 60], [inner + (x - 60) * 0.5, end - 10]] : [[x, from - 8], [x + (inner - x) * 0.5, 78], [inner, 60], [inner + (x - 60) * 0.5, end + 10]], 'line', 3, 8);
    out += cargo(c, what, x, inward ? 14 : 106);
  });
  return out;
}

const t = (id, title, color, moves, o = {}) => ({ id, title, tags: ['transporter', ...(o.tags ?? [])], draw: (c) => transporter(c, { color, moves, ...o }) });

/** Receptor with seven helices crossing the membrane. */
function gpcr(c) {
  let out = c.membrane(66, [[30, 90]]);
  for (let i = 0; i < 6; i++) { const x = 34 + i * 8.7; const up = i % 2; out += c.l(up ? `M${x} 46Q${x + 4.3} 36 ${x + 8.7} 46` : `M${x} 86Q${x + 4.3} 96 ${x + 8.7} 86`, 'plum', 3); }
  out += c.l('M34 46Q26 36 33 26', 'plum', 3) + c.l('M86 86Q90 100 78 106', 'plum', 3);
  for (let i = 0; i < 7; i++) { const x = 34 + i * 8.7; out += c.r(x - 3.6, 46, 7.2, 40, 3.4, i % 2 ? c.lt('plum', 0.3) : 'plum', { sw: 1.4 }); }
  out += c.p('M22 22Q22 8 38 10Q52 8 54 20Q54 31 44 32Q24 34 22 22Z', c.lt('plum', 0.15)) + c.hi('M27 19Q29 13 37 14Q32 16 30 21Z');
  return out + c.l('M52 24C60 20 62 30 68 30S74 40 66 48', 'green', 6) + c.l('M52 24C60 20 62 30 68 30S74 40 66 48', c.lt('green', 0.45), 2.4);
}

/** The three stress sensors of the ER membrane. */
function upr(c) {
  let out = c.membrane(60, [[17, 29], [54, 66], [91, 103]]);
  const one = (x, color, dimer) => {
    out += c.r(x - 4, 42, 8, 38, 3.5, color) + c.p(`M${x - 12} 40Q${x - 14} 18 ${x} 16Q${x + 14} 18 ${x + 12} 40Q${x} 47 ${x - 12} 40Z`, color) + c.hi(`M${x - 8} 33Q${x - 8} 22 ${x} 21Q${x - 4} 26 ${x - 4} 34Z`);
    out += dimer ? c.r(x - 11, 79, 22, 24, 8, c.dk(color, 0.18)) + c.ball(x + 11, 99, 5.6, 'orange', 'P', 7) : c.p(`M${x - 8} 80H${x + 8}L${x + 5} 102H${x - 5}Z`, c.dk(color, 0.18));
  };
  one(23, 'purple', true); one(60, 'teal', true); one(97, 'rose', false);
  return out;
}

export const TRANSPORT_ICONS = [
  t('na-k-atpase', 'Na⁺/K⁺-ATPase', 'blue', [['Na', 'out', -1], ['K', 'in', 1]], { kind: 'pump', tags: ['basolateral', 'all segments'] }),
  t('sglt2', 'SGLT2', 'gold', [['Na', 'in'], ['glucose', 'in']], { tags: ['proximal tubule', 'gliflozin'] }),
  t('glut2', 'GLUT2', 'orange', [['glucose', 'in']], { tags: ['proximal tubule', 'islet'] }),
  t('nhe3', 'NHE3', 'teal', [['Na', 'in'], ['H', 'out']], { tags: ['proximal tubule'] }),
  t('nkcc2', 'NKCC2', 'plum', [['Na', 'in'], ['Cl', 'in'], ['K', 'in']], { tags: ['thick ascending limb', 'loop diuretic'] }),
  t('ncc', 'NCC', 'green', [['Na', 'in'], ['Cl', 'in']], { tags: ['distal convoluted tubule', 'thiazide'] }),
  t('enac', 'ENaC', 'purple', [['Na', 'in']], { kind: 'channel', tags: ['collecting duct', 'amiloride'] }),
  t('romk', 'ROMK', 'teal', [['K', 'out']], { kind: 'channel', tags: ['thick ascending limb', 'collecting duct'] }),
  t('aquaporin-2', 'Aquaporin-2', 'sky', [['water', 'in']], { kind: 'channel', tags: ['collecting duct', 'vasopressin', 'hydration'] }),
  { id: 'glp1-receptor', title: 'GLP-1 receptor with peptide', tags: ['receptor', 'semaglutide', 'incretin'], draw: gpcr },
  { id: 'upr-sensors', title: 'UPR sensors: IRE1, PERK, ATF6', tags: ['er stress', 'proteostasis'], draw: upr },
];

export const MITO_CARRIER_ICONS = [
  t('ucp1', 'Uncoupling protein (UCP1)', 'orange', [['H', 'in']], { tags: ['proton leak', 'thermogenesis'] }),
  t('mcu', 'Mitochondrial Ca²⁺ uniporter', 'rose', [['Ca', 'in']], { kind: 'channel', tags: ['calcium'] }),
  t('pyruvate-carrier', 'Mitochondrial pyruvate carrier', 'slate', [['pyruvate', 'in']], { tags: ['mpc'] }),
];
