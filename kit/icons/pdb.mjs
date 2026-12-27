/** kit/icons/pdb.mjs: icons for proteins added with scripts/fetch-protein.mjs. Membrane proteins are shown in their membrane. */
import { PDB_SHAPES, proteinShape, tint } from '../proteins.mjs';

export const PDB_ICONS = Object.entries(PDB_SHAPES).map(([id, shape]) => ({
  id, title: shape.title, basis: 'structure', tags: ['protein', 'pdb', shape.pdb.toLowerCase(), ...new Set(Object.values(shape.names))],
  draw: (c) => {
    const [left, top, right, bottom] = shape.box; const k = Math.min((shape.membrane ? 80 : 108) / (right - left), 108 / (bottom - top), 1.6);
    const y = 60 - ((top + bottom) / 2) * k; const x = 60 - ((left + right) / 2) * k; const lift = c.theme === 'dark' ? 0.14 : 0;
    const parts = Object.fromEntries(Object.entries(shape.fill).map(([key, v]) => [key, tint(v, lift)]));
    const mem = shape.membrane ? c.membrane(y, [[x + shape.belt[0] * k, x + shape.belt[1] * k]], { half: Math.max(5, (shape.membrane + 4) * k) }) : '';
    return mem + proteinShape({ name: id, id: `i-${id}`, x, y, scale: k, parts, ink: tint(Object.values(shape.fill)[0], -0.55), line: 1 }).svg;
  },
}));
