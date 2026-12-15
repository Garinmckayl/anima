/**
 * kit/icons/molecules.mjs
 * Small molecules. Skeletal formulas are built atom by atom, so their molecular formula can be computed and tested
 * (see formulaOf and scripts/icons.mjs --check).
 * Molecules added with scripts/fetch-molecule.mjs come from PubChem 2D depictions (kit/pubchem-molecules.mjs). They keep
 * PubChem's atom positions and hydrogen counts, and a built-in molecule of the same name always wins.
 */
import { PUBCHEM_MOLECULES } from '../pubchem-molecules.mjs';

const HEX = { C: 'slate', N: 'blue', O: 'red', P: 'orange', S: 'gold', H: 'paper', F: 'green', Cl: 'green', Br: 'brown', I: 'purple', B: 'tan', Na: 'purple', K: 'teal', Mg: 'plum', Ca: 'orange', Fe: 'brown', Se: 'gold', Si: 'tan' };
const VALENCE = { C: 4, N: 3, O: 2, P: 5, S: 6 };

/**
 * atoms: [element, parent index, angle in degrees (0 right, 90 up), bond order, charge]. The first atom has no parent.
 * rings: extra bonds [i, j, order].
 */
export const MOLECULES = {
  pyruvate: { title: 'Pyruvate', formula: 'C3H3O3-', atoms: [['C'], ['C', 0, 30], ['O', 1, 90, 2], ['C', 1, -30], ['O', 3, 30, 2], ['O', 3, -90, 1, -1]] },
  lactate: { title: 'Lactate', formula: 'C3H5O3-', atoms: [['C'], ['C', 0, 30], ['O', 1, 90], ['C', 1, -30], ['O', 3, 30, 2], ['O', 3, -90, 1, -1]] },
  succinate: { title: 'Succinate', formula: 'C4H4O4--', atoms: [['O', null, 0, 1, -1], ['C', 0, 30], ['O', 1, 90, 2], ['C', 1, -30], ['C', 3, 30], ['C', 4, -30], ['O', 5, -90, 2], ['O', 5, 30, 1, -1]] },
  glucose: { title: 'Glucose', formula: 'C6H12O6', atoms: [['C'], ['O', 0, 30], ['C', 1, -30], ['C', 2, -90], ['C', 3, -150], ['C', 4, 150], ['C', 0, 90], ['O', 6, 30], ['O', 2, 30], ['O', 3, -30], ['O', 4, -90], ['O', 5, 210]], rings: [[5, 0, 1]] },
  creatine: { title: 'Creatine', formula: 'C4H9N3O2', atoms: [['N'], ['C', 0, 30], ['N', 1, 90, 2], ['N', 1, -30], ['C', 3, -90], ['C', 3, 30], ['C', 5, -30], ['O', 6, -90, 2], ['O', 6, 30]] },
  phosphocreatine: { title: 'Phosphocreatine', formula: 'C4H10N3O5P', atoms: [['P'], ['O', 0, 90, 2], ['O', 0, 180], ['O', 0, -90], ['N', 0, 0], ['C', 4, 60], ['N', 5, 120, 2], ['N', 5, 0], ['C', 7, 60], ['C', 7, -60], ['C', 9, 0], ['O', 10, 60, 2], ['O', 10, -60]] },
  creatinine: { title: 'Creatinine', formula: 'C4H7N3O', atoms: [['N'], ['C', 0, 54], ['N', 1, -18], ['C', 2, -90], ['C', 0, -54], ['N', 1, 90, 2], ['C', 0, 180], ['O', 3, -54, 2]], rings: [[3, 4, 1]] },
  urea: { title: 'Urea', formula: 'CH4N2O', atoms: [['N'], ['C', 0, 30], ['O', 1, 90, 2], ['N', 1, -30]] },
  adenine: { title: 'Adenine', formula: 'C5H5N5', atoms: [['C'], ['N', 0, 150], ['C', 1, 210, 2], ['N', 2, 270], ['C', 3, 330, 2], ['C', 4, 30], ['N', 0, 90], ['N', 5, 18 - 0, 1], ['C', 7, 90, 2], ['N', 8, 162]], pentagon: true },
  phenylbutyrate: { title: '4-Phenylbutyrate (PBA)', formula: 'C10H11O2-', atoms: [['C'], ['C', 0, 90, 2], ['C', 1, 30], ['C', 2, -30, 2], ['C', 3, -90], ['C', 4, 210, 2], ['C', 3, 30], ['C', 6, -30], ['C', 7, 30], ['C', 8, -30], ['O', 9, -90, 2], ['O', 9, 30, 1, -1]], rings: [[5, 0, 1]] },
  palmitate: { title: 'Palmitate (16:0)', formula: 'C16H31O2-', atoms: [['O', null, 0, 1, -1], ['C', 0, -30], ['O', 1, -90, 2], ...Array.from({ length: 15 }, (_, i) => ['C', i ? i + 2 : 1, i % 2 ? -30 : 30])] },
  carnitine: { title: 'L-Carnitine', formula: 'C7H15NO3', atoms: [['N', null, 0, 1, 1], ['C', 0, 120], ['C', 0, 180], ['C', 0, 240], ['C', 0, 0], ['C', 4, 60], ['O', 5, 120], ['C', 5, 0], ['C', 7, -60], ['O', 8, -120, 2], ['O', 8, 0, 1, -1]] },
  ceramide: { title: 'Ceramide (d18:1/16:0)', formula: 'C34H67NO3', atoms: [['O'], ['C', 0, -30], ['C', 1, 30], ['N', 2, 90], ['C', 3, 90], ['O', 4, 150, 2], ['C', 2, -30], ['O', 6, -90], ['C', 6, 30], ['C', 8, -30, 2], ...Array.from({ length: 13 }, (_, i) => ['C', 9 + i, i % 2 ? -30 : 30]), ...Array.from({ length: 15 }, (_, i) => ['C', i ? 22 + i : 4, i % 2 ? -30 : 30])] },
  taurine: { title: 'Taurine', formula: 'C2H7NO3S', atoms: [['N'], ['C', 0, 30], ['C', 1, -30], ['S', 2, 30], ['O', 3, 90, 2], ['O', 3, 0, 2], ['O', 3, -60]] },
};
export const BUILT_IN_MOLECULES = new Set(Object.keys(MOLECULES));
// Fetched molecules: { title, formula, cid, atoms: ['C', ...], h: [hydrogens per atom], charges: { index: charge }, xy: [[x, y], ...] (y up), bonds: [[i, j, order]] }
for (const [key, m] of Object.entries(PUBCHEM_MOLECULES)) if (!(key in MOLECULES)) MOLECULES[key] = m;

function layout(m) {
  const rad = (a) => (a * Math.PI) / 180;
  const pos = [[0, 0]];
  if (m.pentagon) {
    // Purine: hexagon plus a regular pentagon on the C4-C5 edge
    for (let i = 0; i < 6; i++) pos[i] = [Math.cos(rad(30 + 60 * i)), -Math.sin(rad(30 + 60 * i))];
    pos[6] = [pos[0][0], pos[0][1]]; const a = pos[0]; const b = pos[5]; pos[6] = [a[0] * 2, a[1] * 2];
    const side = 1; const cx = a[0] + (side / 2) / Math.tan(rad(36)); const R = side / 2 / Math.sin(rad(36));
    const at = (deg) => [cx + R * Math.cos(rad(deg)), (a[1] + b[1]) / 2 - R * Math.sin(rad(deg))];
    pos[7] = at(-72); pos[8] = at(0); pos[9] = at(72);
    return pos;
  }
  m.atoms.forEach((a, i) => { if (i) { const p = pos[a[1]]; pos[i] = [p[0] + Math.cos(rad(a[2])), p[1] - Math.sin(rad(a[2]))]; } });
  return pos;
}

const PURINE = { atoms: [['C'], ['C'], ['N'], ['C'], ['N'], ['C'], ['N'], ['N'], ['C'], ['N']], bonds: [[0, 1, 1], [1, 2, 2], [2, 3, 1], [3, 4, 2], [4, 5, 1], [5, 0, 2], [1, 6, 1], [5, 7, 1], [7, 8, 1], [8, 9, 2], [9, 0, 1]] };

export function molecule(key) {
  const m = MOLECULES[key];
  if (m.xy) return { pos: m.xy.map(([x, y]) => [x, -y]), atoms: m.atoms.map((el, i) => [el, null, 0, 1, m.charges?.[i] ?? 0]), bonds: m.bonds, h: m.h };
  if (m.pentagon) {
    const pos = layout(m); pos[6] = [pos[1][0], pos[1][1] - 1];
    return { pos, atoms: PURINE.atoms, bonds: PURINE.bonds };
  }
  return { pos: layout(m), atoms: m.atoms, bonds: [...m.atoms.flatMap((a, i) => (i ? [[a[1], i, a[3] ?? 1]] : [])), ...(m.rings ?? [])] };
}

/** Molecular formula with implicit hydrogens, in Hill order. */
export function formulaOf(key) {
  const { atoms, bonds, h } = molecule(key); const used = atoms.map(() => 0); let charge = 0; const count = { H: 0 };
  for (const [a, b, o] of bonds) { used[a] += o; used[b] += o; }
  atoms.forEach((a, i) => {
    const q = a[4] ?? 0; charge += q; count[a[0]] = (count[a[0]] ?? 0) + 1;
    if (h) { count.H += h[i]; return; } // PubChem lists every hydrogen, so nothing is guessed
    count.H += VALENCE[a[0]] + q - used[i]; if (VALENCE[a[0]] + q - used[i] < 0) throw new Error(`${key}: atom ${i} has too many bonds`);
  });
  const order = ['C', 'H', ...Object.keys(count).filter((k) => !'CH'.includes(k)).sort()];
  return order.filter((k) => count[k]).map((k) => k + (count[k] > 1 ? count[k] : '')).join('') + (charge < 0 ? '-'.repeat(-charge) : '+'.repeat(charge));
}

export function drawMolecule(c, key, size = 110) {
  const { pos: flat, atoms, bonds } = molecule(key);
  // Long chains run along the diagonal so they can be drawn larger.
  const long = Math.max(...flat.map((p) => p[0])) - Math.min(...flat.map((p) => p[0])) > 9;
  const turn = long ? Math.PI / 4 : 0;
  const pos = flat.map(([x, y]) => [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn)]);
  const xs = pos.map((p) => p[0]); const ys = pos.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs); const h = Math.max(...ys) - Math.min(...ys);
  const k = Math.min(size / (w + 0.9), size / (h + 0.9), 24);
  const at = pos.map(([x, y]) => [60 + (x - Math.min(...xs) - w / 2) * k, 60 + (y - Math.min(...ys) - h / 2) * k]);
  const R = Math.max(3.1, k * 0.32); let out = '';
  const line = Math.max(1.6, k * 0.12);
  for (const [a, b, o] of bonds) {
    const [x1, y1] = at[a]; const [x2, y2] = at[b]; const L = Math.hypot(x2 - x1, y2 - y1); const px = -(y2 - y1) / L; const py = (x2 - x1) / L;
    const offs = o === 2 ? [-line, line] : o === 3 ? [-1.8 * line, 0, 1.8 * line] : [0];
    for (const d of offs) out += c.l(`M${(x1 + px * d).toFixed(1)} ${(y1 + py * d).toFixed(1)}L${(x2 + px * d).toFixed(1)} ${(y2 + py * d).toFixed(1)}`, 'line', line);
  }
  atoms.forEach((a, i) => {
    const r = a[0] === 'C' ? R * 0.62 : R;
    out += a[0] === 'C' ? c.e(at[i][0], at[i][1], r, r, 'slate', { sw: Math.min(1.3, k * 0.1) }) : c.ball(at[i][0], at[i][1], r, HEX[a[0]] ?? 'slate', R > 5 ? a[0] : '', R * (a[0].length > 1 ? 0.8 : 1.15));
  });
  return out;
}

const ion = (id, title, color, base, mark, size = 24) => ({ id, title, tags: ['ion'], draw: (c) => c.ball(60, 60, 34, color, c.sup(base, mark, size), size) });

export const MOLECULE_ICONS = [
  ion('proton', 'Proton (H⁺)', 'blue', 'H', '+', 28), ion('sodium', 'Sodium (Na⁺)', 'purple', 'Na', '+'), ion('potassium', 'Potassium (K⁺)', 'teal', 'K', '+', 28), ion('chloride', 'Chloride (Cl⁻)', 'green', 'Cl', '−'), ion('calcium', 'Calcium (Ca²⁺)', 'orange', 'Ca', '2+', 21), ion('magnesium', 'Magnesium (Mg²⁺)', 'plum', 'Mg', '2+', 19),
  { id: 'oxygen', title: 'Oxygen (O₂)', tags: ['gas', 'respiration'], draw: (c) => c.ball(77, 60, 26, 'red') + c.ball(43, 60, 26, 'red') },
  { id: 'water', title: 'Water (H₂O)', tags: ['hydration'], draw: (c) => c.ball(33, 76, 17, 'paper') + c.ball(87, 76, 17, 'paper') + c.ball(60, 54, 28, 'red') },
  { id: 'carbon-dioxide', title: 'Carbon dioxide (CO₂)', tags: ['gas', 'respiration'], draw: (c) => c.ball(30, 60, 21, 'red') + c.ball(90, 60, 21, 'red') + c.ball(60, 60, 22, 'slate') },
  { id: 'superoxide', title: 'Superoxide (O₂•⁻)', tags: ['ros', 'oxidative stress'], draw: (c) => c.ball(70, 66, 24, 'orange') + c.ball(40, 66, 24, 'orange') + c.e(90, 32, 4, 4, 'line', { sw: 0 }) + c.l('M98 32H110', 'line', 3.5) },
  { id: 'hydrogen-peroxide', title: 'Hydrogen peroxide (H₂O₂)', tags: ['ros', 'oxidative stress'], draw: (c) => c.ball(22, 80, 14, 'paper') + c.ball(98, 40, 14, 'paper') + c.ball(75, 60, 23, 'orange') + c.ball(43, 60, 23, 'orange') },
  { id: 'phosphate', title: 'Phosphate (Pi)', tags: ['phosphorylation'], draw: (c) => c.l('M60 60V28M60 60L88 76M60 60L32 76M60 60V92', 'line', 5) + c.ball(60, 24, 14, 'red') + c.ball(90, 76, 14, 'red') + c.ball(30, 76, 14, 'red') + c.ball(60, 96, 14, 'red') + c.ball(60, 60, 20, 'orange', 'P', 22) },
  ...Object.entries(MOLECULES).map(([key, m]) => ({ id: key, title: m.title, tags: ['metabolite', m.formula.replace(/[-+]+$/, ''), ...(m.cid ? ['pubchem', `cid ${m.cid}`, ...(m.synonyms ?? [])] : [])], basis: 'formula', draw: (c) => drawMolecule(c, key) })),
];
