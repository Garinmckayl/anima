/**
 * kit/proteins.mjs
 * Proteins drawn from traced Protein Data Bank structures. Every shape shares one scale (angstroms), so sizes compare correctly.
 * The outlines live in protein-shapes.mjs and pdb-shapes.mjs (written by scripts/fetch-protein.mjs). This file only colours and places them.
 */
import { PROTEIN_SHAPES } from './protein-shapes.mjs';
import { PDB_SHAPES } from './pdb-shapes.mjs';

const fmt = (n) => Number(n.toFixed(2));

/** Blend a #rrggbb colour toward white (t > 0) or black (t < 0). */
export function tint(hex, t) {
  const to = t > 0 ? 255 : 0;
  const k = Math.abs(t);
  return `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k) + to * k).toString(16).padStart(2, '0')).join('')}`;
}

/** How far each subunit sits from the protein's base colour. */
const TONES = {
  complexI: { nModule: -0.12, qModule: 0.14, proximal: -0.24, distal: 0.28 },
  complexII: { sdhA: 0, sdhB: 0.24, sdhC: 0.34, sdhD: 0.4 },
  complexIII: { core: -0.08, cytB: 0.16, cytC1: -0.24, rieske: 0.36 },
  complexIV: { cox1: -0.2, cox2: 0.22, cox3: 0.06, accessory: 0.34 },
  atpSynthase: { alpha: 0, beta: 0.36, rotor: -0.28, cRing: 0.22, aSubunit: -0.14, stalk: 0.54 },
  cytochromeC: { body: 0 },
  supercomplex: { complexI: 0, complexIII: 0.3, complexIV: -0.24 },
  antCytosolOpen: { domain1: -0.14, domain2: 0.2, domain3: -0.3 },
  antMatrixOpen: { domain1: -0.14, domain2: 0.2, domain3: -0.3 },
  vdac: { barrel: 0.1 },
  creatineKinase: { small: 0.34, large: 0, small2: 0.34, large2: -0.12 },
  creatineKinaseOctamer: { A: 0.1, B: -0.2, C: 0.1, D: -0.2, E: 0.28, F: -0.2, G: 0.28, H: -0.2 },
};

/** Tints that tell chains apart when one colour is asked for. */
const STEPS = [0, 0.26, -0.18, 0.4, 0.13, -0.28];

export const PROTEIN_COLORS = {
  complexI: '#5b7896', complexII: '#4f8f8b', complexIII: '#6c74a8', complexIV: '#8a6a9e', atpSynthase: '#3f76ad', cytochromeC: '#c4574b', supercomplex: '#5b7896',
  antCytosolOpen: '#7d77b5', antMatrixOpen: '#7d77b5', vdac: '#7d77b5', creatineKinase: '#7f8b9b', creatineKinaseOctamer: '#7f8b9b',
};

/**
 * @param {object} opts
 * @param {string} [opts.name]      A name from PROTEIN_SHAPES or PDB_SHAPES
 * @param {object} [opts.shape]     A shape object instead of a name
 * @param {string} [opts.id]
 * @param {number} [opts.x=0]       Centre of the protein's membrane axis
 * @param {number} [opts.y=0]       Membrane midplane
 * @param {number} [opts.scale=1]   Drawing units per angstrom
 * @param {boolean} [opts.flip]     Mirror left to right
 * @param {string} [opts.color]     One base colour, #rrggbb, instead of the colours stored per chain
 * @param {object} [opts.parts]     Colour per chain, overrides the rest
 * @param {string} [opts.ink]
 * @param {number} [opts.line=1.3]  Outline width in drawing units
 * @returns {{ svg: string, anchors: object, box: object }}
 */
export function proteinShape(opts = {}) {
  const { name, id = `protein-${name}`, x = 0, y = 0, scale = 1, flip = false, color = PROTEIN_COLORS[name] ?? null, parts = {}, ink = '#1f2428', line = 1.3 } = opts;
  const shape = opts.shape ?? PROTEIN_SHAPES[name] ?? PDB_SHAPES[name];
  if (!shape) throw new Error(`unknown protein shape "${name}"`);
  const w = line / scale;
  const fills = shape.fill && !color;
  const subunits = Object.entries(shape.parts)
    .map(([key, d], i) => `<path data-part="${key}" d="${d}" fill="${parts[key] ?? (fills ? shape.fill[key] : tint(color, TONES[name]?.[key] ?? (shape.fill ? STEPS[i % STEPS.length] : 0)))}" fill-rule="evenodd" stroke="${ink}" stroke-width="${fmt(w * 0.45)}" stroke-linejoin="round"/>`)
    .join('');
  const svg = `<g id="${id}" class="protein" data-pdb="${shape.pdb}" transform="translate(${fmt(x)} ${fmt(y)}) scale(${fmt((flip ? -1 : 1) * scale * 1000) / 1000} ${fmt(scale * 1000) / 1000})"><path d="${shape.outline}" fill="${tint(color ?? Object.values(shape.fill)[0], -0.3)}" stroke="${ink}" stroke-width="${fmt(w * 2)}" stroke-linejoin="round"/>${subunits}<path d="${shape.shade}" fill="#0b1a2a" fill-rule="evenodd" opacity="0.13"/><path d="${shape.relief}" fill="#ffffff" fill-rule="evenodd" opacity="0.17"/></g>`;
  const [a, t, b, d] = shape.box;
  const [left, right] = flip ? [-b, -a] : [a, b];
  const [bl, br] = flip ? [-shape.belt[1], -shape.belt[0]] : shape.belt;
  const at = (px, py) => ({ x: fmt(x + px * scale), y: fmt(y + py * scale) });
  return {
    svg,
    anchors: { center: at((left + right) / 2, (t + d) / 2), top: at((left + right) / 2, t), bottom: at((left + right) / 2, d), left: at(left, 0), right: at(right, 0), beltLeft: at(bl, 0), beltRight: at(br, 0) },
    box: { left: left * scale, right: right * scale, top: t * scale, bottom: d * scale, beltLeft: bl * scale, beltRight: br * scale },
  };
}

/**
 * A standalone .svg file for one protein, in the light or dark theme. Membrane proteins sit in a membrane band
 * as thick as the hydrophobic core OPM reports.
 * @param {string|object} which  A name from PDB_SHAPES, or a shape object
 * @param {{ theme?: 'light'|'dark', size?: number }} [o]
 */
export function proteinSvg(which, { theme = 'light', size = 480 } = {}) {
  const shape = typeof which === 'string' ? PDB_SHAPES[which] : which;
  if (!shape) throw new Error(`unknown protein shape "${which}"`);
  const name = typeof which === 'string' ? which : 'protein';
  const [left, top, right, bottom] = shape.box;
  const pad = Math.max(right - left, bottom - top) * 0.08;
  const half = shape.membrane ?? 0;
  const x0 = left - pad * (half ? 4 : 1); const x1 = right + pad * (half ? 4 : 1);
  const y0 = Math.min(top, -half) - pad; const y1 = Math.max(bottom, half) + pad;
  const lift = theme === 'dark' ? 0.14 : 0;
  const parts = Object.fromEntries(Object.entries(shape.fill).map(([k, v]) => [k, tint(v, lift)]));
  const ink = tint(Object.values(shape.fill)[0], theme === 'dark' ? -0.7 : -0.55);
  const lipid = theme === 'dark' ? '#8a7350' : '#e3bd86';
  const band = half ? `<rect x="${fmt(x0)}" y="${fmt(-half)}" width="${fmt(x1 - x0)}" height="${fmt(2 * half)}" fill="${lipid}" opacity="0.4"/><path d="M${fmt(x0)} ${fmt(-half)}H${fmt(x1)}M${fmt(x0)} ${fmt(half)}H${fmt(x1)}" stroke="${lipid}" stroke-width="${fmt((x1 - x0) / 300)}"/>` : '';
  const body = proteinShape({ shape, id: `pdb-${name}`, parts, ink, line: (x1 - x0) / 400 }).svg;
  const w = x1 - x0; const h = y1 - y0;
  const title = `${shape.title} (PDB ${shape.pdb})`.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(h)}" width="${size}" height="${fmt((size * h) / w)}"><title>${title}</title>${band}${body}</svg>\n`;
}

export { PROTEIN_SHAPES, PDB_SHAPES };
