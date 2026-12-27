/**
 * kit/icons/soft-physiology-advanced.mjs
 * Softly shaded Human Physiology icons covering cardiac conduction & plateau AP, ventilatory mechanics,
 * autonomic pathways, ear & olfactory senses, renal countercurrent/RAAS/acid-base, colon, pancreatic acinus,
 * synovial joint, and bone remodeling cells. Plain paths, clipPaths and gradients only.
 */
import { tube, tree, smooth, spline, studio, lighter, darker, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

/** 1. Cardiac conduction system: translucent coral heart with glowing SA node, AV node, Bundle of His, and Purkinje fibres. */
export function cardiacConduction() {
  const s = studio('ccd');
  // Great vessels stubbed subtly at top.
  const vessels = tube([[84, 24, 22], [84, 68, 22]], 22, '#6c8ec0', { layers: 5, edge: 1.0, cap: false })
    + tube([[120, 74, 22], [122, 42, 22], [146, 36, 20], [156, 66, 18]], 21, '#da706a', { layers: 5, edge: 1.0, cap: false });

  // Translucent rosy heart silhouette so the golden electrical pathways shine clearly inside.
  const heartD = smooth([[116, 68], [152, 64], [182, 82], [194, 116], [190, 156], [172, 194], [146, 220], [126, 224], [100, 210], [70, 184], [52, 148], [50, 110], [66, 80], [92, 70]]);
  const heartFill = s.radial([[0, '#f9d4cc', 0.88], [0.5, '#e2887f', 0.86], [0.9, '#b85052', 0.90], [1, '#983a42', 0.92]], { cx: 0.36, cy: 0.30, r: 0.80 });

  // Conduction network: SA node (upper right atrium, viewer's left) -> internodal tracts -> AV node -> Bundle of His -> L/R branches -> Purkinje fibres.
  const pathways = [
    'M76 96C82 88 102 94 114 114', // anterior internodal
    'M76 96C88 106 100 112 114 114', // middle internodal
    'M76 96C72 114 88 124 114 114', // posterior internodal
    'M114 114L124 134L128 160', // Bundle of His
    'M124 134C112 160 100 182 104 196C90 190 74 172 68 148', // right bundle -> Purkinje
    'M124 134C138 158 146 184 140 204C158 194 176 166 178 134', // left bundle -> Purkinje
    'M74 166L86 156M92 184L98 172M164 174L152 166M174 150L160 144', // fine Purkinje twigs
  ].join('');
  const glow = `<path d="${pathways}" fill="none" stroke="#ffdf6e" stroke-width="7.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>`;
  const tracts = `<path d="${pathways}" fill="none" stroke="#f5c63c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="${pathways}" fill="none" stroke="#fff9d6" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>`;

  // Glowing SA node and AV node pacemaker hubs.
  const saNode = `<circle cx="76" cy="96" r="14" fill="${s.radial([[0, '#fff7cc', 0.9], [0.6, '#f6c844', 0.45], [1, '#f6c844', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`
    + s.ball(76, 96, 8.2, 7.2, '#f5c23b', { sw: 1.0, shine: 0.7 });
  const avNode = `<circle cx="114" cy="114" r="12" fill="${s.radial([[0, '#fff7cc', 0.85], [0.6, '#f6c844', 0.4], [1, '#f6c844', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`
    + s.ball(114, 114, 7.2, 6.4, '#f5c23b', { sw: 1.0, shine: 0.7 });

  return art(240, 238, s, `${vessels}<path d="${heartD}" fill="${heartFill}" stroke="${darker('#cf5850', 0.48)}" stroke-width="1.45"/>${glow}${tracts}${saNode}${avNode}`);
}

/** 2. Ventricular cardiac action potential: Phase 0 upstroke, Phase 1 notch, Phase 2 Ca2+ plateau, Phase 3 repolarization, Phase 4 rest. */
export function cardiacActionPotential(t = {}) {
  const s = studio('cap');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M48 28V176H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M48 76H224" fill="none" stroke="${muted}" stroke-width="1.15" stroke-dasharray="4 4" opacity="0.5"/>`;

  // Ventricular myocyte plateau AP: rest -90 (160) -> sharp Phase 0 upstroke to +25 (46) -> Phase 1 notch (62) -> flat Phase 2 Ca2+ plateau (62..74) -> Phase 3 repol -> rest (160).
  const pts = [[52, 160], [74, 160], [78, 152], [83, 46], [89, 62], [116, 62], [142, 68], [160, 82], [174, 128], [186, 156], [204, 160], [222, 160]];
  const waveD = poly(spline(pts, 2.5));
  const area = `<path d="${waveD}L222 160L52 160Z" fill="${s.linear([[0, '#d95b50', 0.24], [0.65, '#e8a846', 0.14], [1, '#588ec9', 0.04]], [0, 0, 0, 1])}"/>`;
  const strokeGrad = s.linear([[0, '#d44b47'], [0.35, '#e59c3c'], [0.7, '#4f8ac2'], [1, '#4f8ac2']], [0, 0, 1, 0]);
  const curve = `<path d="${waveD}" fill="none" stroke="${strokeGrad}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Phase numbers (0, 1, 2, 3, 4) cleanly positioned along the trace.
  const lbls = `<text x="42" y="81" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="${muted}">0</text>`
    + `<text x="42" y="164" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${muted}">−90</text>`
    + `<text x="72" y="106" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#d44b47">0</text>`
    + `<text x="122" y="53" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#cf8a2e">2 (Ca²⁺)</text>`
    + `<text x="184" y="114" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#4f8ac2">3</text>`
    + `<text x="208" y="152" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">4</text>`;

  return art(256, 212, s, `${panel}${axes}${area}${curve}${lbls}`);
}

/** 3. Ventilatory mechanics: lungs expanding inside thoracic cage with domed crimson diaphragm flattening on inspiration. */
export function ventilatoryMechanics() {
  const s = studio('vnt');
  // Soft pale-blue thoracic cavity contour behind lungs.
  const thorax = `<path d="M56 54C32 82 22 134 26 178C76 164 164 164 214 178C218 134 208 82 184 54C160 36 80 36 56 54Z" fill="${s.radial([[0, '#eef6fb'], [0.75, '#d8e9f5'], [1, '#bad4e8']], { cx: 0.5, cy: 0.4, r: 0.72 })}" stroke="#7f9cb5" stroke-width="1.5"/>`;
  // Simplified soft coral lungs & ringed trachea.
  const trachea = `<rect x="112" y="12" width="16" height="54" rx="4" fill="${s.linear([[0, '#d8cac0'], [0.4, '#faf4ee'], [1, '#bdaea6']], [0, 0, 1, 0])}" stroke="#8d7c78" stroke-width="1.2"/>`;
  const rLung = `<path d="M106 58C88 46 60 66 46 112C38 140 42 158 56 154C78 148 98 146 108 138V68Z" fill="${s.dome('#e89990', { shine: 0.42, shade: 0.24 })}" stroke="#9b5054" stroke-width="1.35"/>`;
  const lLung = `<path d="M134 58C152 46 180 66 194 112C202 140 198 158 184 154C162 148 142 146 132 138V68Z" fill="${s.dome('#e89990', { shine: 0.42, shade: 0.24 })}" stroke="#9b5054" stroke-width="1.35"/>`;

  // Domed relaxed diaphragm (solid crimson arch) + flattened contracted inspiration contour (dashed) + downward/outward arrows.
  const domeD = 'M28 176C68 140 172 140 212 176L210 192C170 160 70 160 30 192Z';
  const diaphragm = `<path d="${domeD}" fill="${s.linear([[0, '#ea8d84'], [0.45, '#cf524c'], [1, '#963039']], [0, 0, 0, 1])}" stroke="#782630" stroke-width="1.4" stroke-linejoin="round"/>`;
  const contracted = `<path d="M36 196C78 184 162 184 204 196" fill="none" stroke="#cf524c" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round"/>`;
  // Inspiration airflow & diaphragm downward contraction arrows.
  const arrows = `<path d="M120 158V186M113 179L120 187L127 179M120 20V44M115 39L120 45L125 39M42 114H20M26 109L19 114L26 119M198 114H220M214 109L221 114L214 119" fill="none" stroke="#3f82b5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;

  return art(240, 214, s, `${thorax}${trachea}${rLung}${lLung}${diaphragm}${contracted}${arrows}`);
}

/** 4. Autonomic two-neuron pathway: CNS -> preganglionic myelinated axon -> ganglion synapse -> postganglionic axon -> effector. */
export function autonomicPathway(t = {}) {
  const s = studio('aut');
  const dark = isDark(t);
  const muted = dark ? '#a4b2c0' : '#566472';

  // CNS spinal cord block on the left.
  const cns = `<rect x="12" y="34" width="38" height="140" rx="12" fill="${s.linear([[0, '#f8f2e6'], [0.6, '#e5d8c4'], [1, '#cbbba4']], [0, 0, 1, 0])}" stroke="#968572" stroke-width="1.4"/>`
    + `<text x="31" y="108" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#6e5a4c">CNS</text>`;

  // Top row (Sympathetic: short preganglionic -> near ganglion -> long postganglionic -> coral effector).
  const symPre = `<path d="M36 68H84" stroke="#df9d3e" stroke-width="4.2" stroke-linecap="round"/>`
    + `<rect x="52" y="61" width="20" height="14" rx="5" fill="#d9e7f2" stroke="#6d869c" stroke-width="1.0"/>`;
  const symGang = s.ball(96, 68, 14, 14, '#f3d28c', { sw: 1.2, shine: 0.55 }) + s.ball(96, 68, 5, 5, '#c97834', { sw: 0.6 });
  const symPost = `<path d="M110 68H206" stroke="#d4564a" stroke-width="3.6" stroke-dasharray="7 4" stroke-linecap="round"/>`;
  const symEff = s.ball(222, 68, 18, 18, '#d45850', { sw: 1.3, shine: 0.48 });

  // Bottom row (Parasympathetic: long preganglionic -> terminal ganglion near organ -> short postganglionic -> teal effector).
  const paraPre = `<path d="M36 142H164" stroke="#52a194" stroke-width="4.2" stroke-linecap="round"/>`
    + [64, 96, 128].map((x) => `<rect x="${x - 10}" y="135" width="20" height="14" rx="5" fill="#d9e7f2" stroke="#6d869c" stroke-width="1.0"/>`).join('');
  const paraGang = s.ball(176, 142, 14, 14, '#a6ded2', { sw: 1.2, shine: 0.55 }) + s.ball(176, 142, 5, 5, '#357a6e', { sw: 0.6 });
  const paraPost = `<path d="M190 142H206" stroke="#3c82b5" stroke-width="3.6" stroke-dasharray="5 3" stroke-linecap="round"/>`;
  const paraEff = s.ball(222, 142, 18, 18, '#529eb0', { sw: 1.3, shine: 0.48 });

  const somas = s.ball(32, 68, 6, 6, '#df9d3e', { sw: 0.8 }) + s.ball(32, 142, 6, 6, '#52a194', { sw: 0.8 });
  const lbls = `<text x="152" y="48" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${dark ? '#f0948a' : '#b8423a'}">Sympathetic</text>`
    + `<text x="116" y="176" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${dark ? '#7fd1c2' : '#2f7a6e'}">Parasympathetic</text>`
    + `<text x="128" y="198" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="${muted}">Preganglionic → Ganglion → Postganglionic</text>`;

  return art(256, 208, s, `${cns}${symPre}${symPost}${symGang}${symEff}${paraPre}${paraPost}${paraGang}${paraEff}${somas}${lbls}`);
}

/** 5. Sympathetic vs. parasympathetic autonomic balance: fight-or-flight coral vs. rest-and-digest teal across a fulcrum. */
export function sympatheticVsParasympathetic(t = {}) {
  const s = studio('svp');
  const dark = isDark(t);
  const barCol = dark ? '#8d9dab' : '#5e6d7c';

  // Fulcrum base & gently balanced autonomic beam.
  const base = `<path d="M128 132L104 184H152Z" fill="${s.linear([[0, '#d2dce5'], [0.5, '#9eaab6'], [1, '#717f8c']], [0, 0, 1, 0])}" stroke="#52606d" stroke-width="1.35" stroke-linejoin="round"/>`
    + `<rect x="86" y="182" width="84" height="12" rx="5" fill="${s.linear([[0, '#c6d1db'], [1, '#8593a0']], [0, 0, 0, 1])}" stroke="#52606d" stroke-width="1.2"/>`;
  const beam = `<path d="M40 124H216" stroke="${barCol}" stroke-width="6.5" stroke-linecap="round"/>`
    + s.ball(128, 124, 9, 9, '#b8c4cf', { sw: 1.2 });

  // Left: Sympathetic pan & glowing coral-amber lightning orb.
  const leftPan = `<path d="M58 124V104" stroke="${barCol}" stroke-width="3.2"/>`
    + s.ball(58, 74, 34, 34, '#df6352', { sw: 1.45, shine: 0.52, shade: 0.28 })
    + `<path d="M62 54L47 76H58L53 94L70 70H59Z" fill="#fff7d6" stroke="#b5442e" stroke-width="0.8" stroke-linejoin="round"/>`;

  // Right: Parasympathetic pan & calm teal-green wave orb.
  const rightPan = `<path d="M198 124V104" stroke="${barCol}" stroke-width="3.2"/>`
    + s.ball(198, 74, 34, 34, '#4ca394', { sw: 1.45, shine: 0.52, shade: 0.28 })
    + `<path d="M178 74Q188 62 198 74T218 74M181 84Q190 74 199 84T216 84" fill="none" stroke="#eefcf8" stroke-width="3.2" stroke-linecap="round"/>`;

  const lbls = `<text x="58" y="26" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${dark ? '#f0948a' : '#b8423a'}">Sympathetic</text>`
    + `<text x="198" y="26" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${dark ? '#7fd1c2' : '#2f7a6e'}">Parasympathetic</text>`;

  return art(256, 206, s, `${base}${beam}${leftPan}${rightPan}${lbls}`);
}

/** 6. Ear anatomy cutaway: external auditory canal, pearly tympanic membrane, articulated ossicles, semicircular canals & cochlea. */
export function outerMiddleInnerEar() {
  const s = studio('ear');
  // Soft warm-peach external auditory canal leading to the angled pearly tympanic membrane.
  const canal = `<path d="M12 94H92V132H12C18 118 18 108 12 94Z" fill="${s.linear([[0, '#d6a488'], [0.45, '#f2cfb8'], [1, '#c89278']], [0, 0, 0, 1])}" stroke="#956452" stroke-width="1.35"/>`;
  const cavity = `<ellipse cx="122" cy="112" rx="34" ry="38" fill="${s.radial([[0, '#fae9dc'], [0.78, '#e8c4b0'], [1, '#c99884']], { cx: 0.45, cy: 0.4, r: 0.72 })}" stroke="#9a685a" stroke-width="1.35"/>`;
  const eardrum = `<ellipse cx="94" cy="112" rx="7.5" ry="26" transform="rotate(-14 94 112)" fill="${s.radial([[0, '#ffffff'], [0.55, '#dfe9f0'], [1, '#b2c2ce']], { cx: 0.4, cy: 0.35, r: 0.75 })}" stroke="#6c8090" stroke-width="1.35"/>`;

  // Three tiny articulated ivory middle-ear ossicles (malleus -> incus -> stapes on oval window).
  const ossicles = tree([
    [[94, 114, 5.5], [104, 92, 6.5], [116, 88, 7]],
    [[116, 88, 6.5], [128, 102, 5.5], [142, 106, 5]],
  ], '#f2eadb', { layers: 4, edge: 0.75, shade: 0.24, shine: 0.5 }).all
    + `<ellipse cx="146" cy="106" rx="4" ry="8" fill="#ebe1d0" stroke="#8d7e6c" stroke-width="1.1"/>`;

  // Inner ear: semicircular canals arching above + spiral cochlea curving below on the right!
  const canals = `<path d="M164 88C150 56 176 34 192 56C198 66 190 80 182 88M174 84C178 52 212 48 214 74C215 86 202 92 190 92" fill="none" stroke="#8f6b54" stroke-width="11" stroke-linecap="round"/>`
    + `<path d="M164 88C150 56 176 34 192 56C198 66 190 80 182 88M174 84C178 52 212 48 214 74C215 86 202 92 190 92" fill="none" stroke="#e8c39d" stroke-width="7.8" stroke-linecap="round"/>`
    + `<path d="M164 88C150 56 176 34 192 56M174 84C178 52 212 48 214 74" fill="none" stroke="#fff3e3" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>`;

  // Compact coiled cochlea spiral on right.
  const cPts = [];
  for (let i = 0; i <= 32; i += 1) {
    const t = i / 32; const a = 2.6 + t * 2.15 * 2 * Math.PI; const r = 34 * (1 - t) + 3;
    cPts.push([194 + r * Math.cos(a), 124 + r * Math.sin(a), 18 * (1 - t * 0.72) + 4]);
  }
  const cochlea = tube(cPts, 14, '#e3bd98', { layers: 6, edge: 1.1, shade: 0.28, shine: 0.48 });
  const nerve = tube([[214, 108, 12], [234, 100, 11], [250, 96, 10]], 11, '#e6c45c', { layers: 5, edge: 0.85, cap: false });

  return art(258, 186, s, `${nerve}${canals}${cavity}${canal}${eardrum}${ossicles}${cochlea}`);
}

/** 7. Olfactory epithelium & bulb: cribriform plate separating olfactory bulb glomeruli above from bipolar receptor neurons & odorants below. */
export function olfactoryEpithelium() {
  const s = studio('olf');
  // Golden-amber olfactory bulb along the top with spherical synaptic glomeruli.
  const bulbD = 'M18 16H222V66C190 74 50 74 18 66Z';
  const bulb = `<path d="${bulbD}" fill="${s.linear([[0, '#fae5ad'], [0.5, '#e8bf68'], [1, '#c99842']], [0, 0, 0, 1])}" stroke="#946e2b" stroke-width="1.4"/>`;
  const gloms = [64, 120, 176].map((x) => s.ball(x, 46, 15, 13, '#e8966e', { sw: 1.0, shine: 0.5 })).join('');

  // Perforated ivory cribriform bone plate separating bulb from nasal epithelium.
  const bone = [[14, 42], [74, 34], [130, 34], [186, 40]].map(([x, w]) =>
    `<rect x="${x}" y="76" width="${w}" height="18" rx="6" fill="${s.linear([[0, '#fbf6eb'], [0.6, '#e6dac4'], [1, '#c4b49c']], [0, 0, 0, 1])}" stroke="#968570" stroke-width="1.2"/>`).join('');

  // Pinkish columnar olfactory epithelium layer + translucent sky-blue mucus layer at bottom.
  const epi = `<rect x="18" y="98" width="204" height="62" rx="6" fill="${s.linear([[0, '#f7cfc5'], [0.6, '#e5a49a'], [1, '#cc847e']], [0, 0, 0, 1])}" stroke="#9e5d5b" stroke-width="1.3"/>`;
  const mucus = `<path d="M18 160H222V194C186 202 146 188 120 194C90 202 52 188 18 194Z" fill="${s.linear([[0, '#d8eef9', 0.78], [1, '#a9d4eb', 0.85]], [0, 0, 0, 1])}" stroke="#6c9cb8" stroke-width="1.2"/>`;

  // Three bipolar teal olfactory receptor neurons ascending through cribriform foramina to glomeruli, with sensory cilia below!
  const neurons = [64, 120, 176].map((x) =>
    `<path d="M${x} 54V164M${x} 164L${x - 10} 180M${x} 164L${x} 184M${x} 164L${x + 10} 180" fill="none" stroke="#367a6e" stroke-width="3.2" stroke-linecap="round"/>`
    + s.ball(x, 128, 11, 16, '#58ab9d', { sw: 1.1, shine: 0.5 })
    + s.ball(x, 128, 5, 6.5, '#5a4b92', { sw: 0.6 })).join('');

  // Airborne golden-purple odorant molecules drifting up into the mucus cilia.
  const odorants = [[44, 210, '#e8a846'], [82, 204, '#927ec9'], [118, 214, '#e8a846'], [156, 206, '#e06c64'], [194, 212, '#927ec9'], [134, 186, '#e8a846']].map(([x, y, col]) =>
    s.ball(x, y, 5.2, 5.2, col, { sw: 0.75, shine: 0.65 })).join('');

  return art(240, 228, s, `${epi}${mucus}${bulb}${gloms}${bone}${neurons}${odorants}`);
}

/** 8. Loop of Henle countercurrent multiplier: medullary osmolarity gradient (300->1200) with H2O exit & active NaCl pumping. */
export function countercurrentMultiplier(t = {}) {
  const s = studio('ccm');
  const dark = isDark(t);
  const muted = dark ? '#b8c6d4' : '#4a5a6a';

  // Medullary osmolarity gradient backdrop (pale cortex 300 mOsm at top -> deeper violet-blue inner medulla 1200 mOsm at bottom).
  const gradBg = `<rect x="14" y="16" width="212" height="202" rx="16" fill="${s.linear([[0, '#f3f7fb', dark ? 0.16 : 0.9], [0.5, '#c7d9ee', dark ? 0.25 : 0.85], [1, '#7a96c9', dark ? 0.42 : 0.78]], [0, 0, 0, 1])}" stroke="${dark ? '#48586a' : '#a8bbd0'}" stroke-width="1.4"/>`;

  // Hairpin Loop of Henle: thin descending limb (gold-cream, H2O permeable) + thick ascending limb (purple-violet, active NaCl pump).
  const desc = tube([[84, 28, 12], [84, 128, 10], [88, 180, 10], [116, 198, 10]], 11, '#e6be6c', { layers: 6, edge: 1.0, cap: false });
  const asc = tube([[116, 198, 10], [144, 180, 11], [150, 146, 17], [150, 86, 18], [150, 28, 18]], 17, '#8c80c4', { layers: 6, edge: 1.1, cap: false });

  // Blue passive H2O efflux arrows leaving thin descending limb (left) + coral active NaCl pumping arrows leaving thick ascending limb (right).
  const h2o = [64, 104, 144].map((y) =>
    `<path d="M74 ${y}H46M52 ${y - 5}L45 ${y}L52 ${y + 5}" fill="none" stroke="#3e82b8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const nacl = [64, 104, 144].map((y) =>
    `<path d="M164 ${y}H192M186 ${y - 5}L193 ${y}L186 ${y + 5}" fill="none" stroke="#d44e48" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

  const lbls = `<text x="58" y="48" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${dark ? '#8bc2ee' : '#2e6896'}">H₂O</text>`
    + `<text x="180" y="48" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${dark ? '#f08a82' : '#b83c36'}">NaCl</text>`
    + `<text x="218" y="34" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="${muted}">300</text>`
    + `<text x="218" y="208" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="${dark ? '#e4ecf4' : '#2f3d52'}">1200</text>`;

  return art(240, 232, s, `${gradBg}${desc}${asc}${h2o}${nacl}${lbls}`);
}

/** 9. Renin-angiotensin-aldosterone system (RAAS): Kidney -> Liver -> Lungs (ACE) -> Adrenal/Vessels cascade. */
export function raasAxis(t = {}) {
  const s = studio('raa');
  const dark = isDark(t);
  const arcCol = dark ? '#92a4b6' : '#5f7082';
  const cx = 120; const cy = 120; const R = 72;

  // Four clockwise connecting arcs between the 4 RAAS organ nodes.
  const arc = (a1, a2) => {
    const r1 = (a1 * Math.PI) / 180; const r2 = (a2 * Math.PI) / 180;
    const x1 = cx + R * Math.cos(r1); const y1 = cy + R * Math.sin(r1);
    const x2 = cx + R * Math.cos(r2); const y2 = cy + R * Math.sin(r2);
    const tx = -Math.sin(r2); const ty = Math.cos(r2);
    const hx = x2 - tx * 10; const hy = y2 - ty * 10;
    return `<path d="M${f1(x1)} ${f1(y1)}A${R} ${R} 0 0 1 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${arcCol}" stroke-width="3.6" stroke-linecap="round"/>`
      + `<path d="M${f1(x2 + tx * 2.5)} ${f1(y2 + ty * 2.5)}L${f1(hx - ty * 5.8)} ${f1(hy + tx * 5.8)}L${f1(hx + ty * 5.8)} ${f1(hy - tx * 5.8)}Z" fill="${arcCol}"/>`;
  };
  const ring = arc(-62, -26) + arc(28, 64) + arc(118, 154) + arc(208, 244);

  // Four softly shaded organ-coded pills: Kidney/Renin (top), Liver/Ang I (right), Lungs/ACE->Ang II (bottom), Adrenal/Aldo (left).
  const pill = (x, y, col, line1, line2, rx = 31) =>
    s.ball(x, y, rx, 25, col, { sw: 1.35, shine: 0.48, shade: 0.28 })
    + `<text x="${x}" y="${y - 2}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#ffffff">${line1}</text>`
    + `<text x="${x}" y="${y + 11}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="#ffffff" opacity="0.9">${line2}</text>`;

  const center = `<text x="120" y="117" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" fill="${dark ? '#e4ecf4' : '#2d3a48'}">RAAS</text>`
    + `<text x="120" y="132" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="${dark ? '#f08e84' : '#b8423a'}">↑ BP / Na⁺</text>`;

  return art(240, 240, s,
    `${ring}${center}`
    + pill(120, 46, '#cf5c54', 'Kidney', 'Renin')
    + pill(194, 120, '#a66250', 'Liver', 'Ang I')
    + pill(120, 194, '#df847c', 'Lungs', 'ACE→Ang II', 37)
    + pill(46, 120, '#d8a648', 'Adrenal', 'Aldo'));
}

/** 10. Acid-base bicarbonate buffer balance: CO2 + H2O <-> H+ + HCO3- regulated by lungs (left) and kidneys (right). */
export function acidBaseBuffer(t = {}) {
  const s = studio('abb');
  const dark = isDark(t);
  const barCol = dark ? '#8d9dab' : '#5e6d7c';
  const eqCol = dark ? '#eef2f6' : '#1f2428';

  // Classic physiological pH balance scale!
  const base = `<path d="M128 118L104 172H152Z" fill="${s.linear([[0, '#d2dce5'], [0.5, '#9eaab6'], [1, '#717f8c']], [0, 0, 1, 0])}" stroke="#52606d" stroke-width="1.35" stroke-linejoin="round"/>`
    + `<rect x="86" y="170" width="84" height="11" rx="5" fill="${s.linear([[0, '#c6d1db'], [1, '#8593a0']], [0, 0, 0, 1])}" stroke="#52606d" stroke-width="1.2"/>`
    + `<text x="128" y="158" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="#ffffff">pH</text>`;
  const beam = `<path d="M32 110H224" stroke="${barCol}" stroke-width="6.0" stroke-linecap="round"/>`
    + s.ball(128, 110, 8.5, 8.5, '#b8c4cf', { sw: 1.2 });

  // Left arm: Respiratory CO2 acid side (rose-coral pill) + Right arm: Renal HCO3- base side (blue-teal pill).
  const left = `<path d="M56 110V94" stroke="${barCol}" stroke-width="3"/>`
    + s.ball(56, 68, 38, 25, '#df746c', { sw: 1.35, shine: 0.48, shade: 0.26 })
    + `<text x="56" y="66" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="#ffffff">CO₂</text>`
    + `<text x="56" y="80" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="#ffffff" opacity="0.92">Lungs</text>`;

  const right = `<path d="M200 110V94" stroke="${barCol}" stroke-width="3"/>`
    + s.ball(200, 68, 38, 25, '#4e8bb8', { sw: 1.35, shine: 0.48, shade: 0.26 })
    + `<text x="200" y="66" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12.5" font-weight="700" fill="#ffffff">HCO₃⁻</text>`
    + `<text x="200" y="80" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="#ffffff" opacity="0.92">Kidneys</text>`;

  const eq = `<text x="128" y="72" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="18" font-weight="700" fill="${barCol}">⇌</text>`
    + `<text x="128" y="204" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${eqCol}" opacity="0.82">CO₂ + H₂O ⇌ H⁺ + HCO₃⁻</text>`;

  return art(256, 216, s, `${base}${beam}${left}${right}${eq}`);
}

/** 11. Large intestine (colon): haustrated ascending, transverse, descending, sigmoid colon, cecum with appendix, and rectum. */
export function colon() {
  const s = studio('col');
  const colColor = '#dfa092';
  // Appendix worm-like projection off the lower-left cecum.
  const appendix = tube([[46, 174, 8], [34, 192, 7], [44, 206, 6]], 7, '#d48d80', { layers: 5, edge: 0.9, shade: 0.26, shine: 0.44 });

  // Haustrated colon beads tracing cecum -> ascending -> hepatic flexure -> transverse -> splenic flexure -> descending -> sigmoid -> rectum!
  const haustra = [
    // Ascending (left)
    [52, 166, 21, 16, 6], [48, 144, 20, 15, 2], [46, 122, 19, 15, -2], [46, 100, 19, 15, 0], [48, 78, 20, 15, 10], [56, 58, 20, 16, 28],
    // Transverse (top, gentle sag)
    [76, 52, 17, 19, 6], [98, 56, 17, 19, 4], [120, 60, 17, 19, 0], [142, 56, 17, 19, -4], [164, 52, 17, 19, -8], [184, 58, 20, 16, -28],
    // Descending (right)
    [192, 78, 19, 15, -8], [194, 100, 18, 15, 0], [194, 122, 18, 15, 2], [192, 144, 18, 15, 6], [186, 164, 18, 15, 22],
    // Sigmoid -> Rectum (bottom center)
    [168, 176, 16, 16, 14], [148, 178, 15, 15, -8], [130, 184, 15, 15, -24], [122, 202, 16, 18, 0],
  ];
  const pouches = haustra.map(([x, y, rx, ry, rot]) =>
    s.ball(x, y, rx, ry, colColor, { rot, sw: 1.35, shine: 0.45, shade: 0.26 })).join('');

  // Pale longitudinal tenia coli ribbon running smoothly along the center of the colon.
  const tenia = `<path d="M50 164C44 128 44 84 54 58C76 50 102 60 120 60C138 60 164 50 186 58C196 84 196 128 188 164C178 178 148 174 130 184" fill="none" stroke="#f8e5db" stroke-width="4.2" stroke-linecap="round" opacity="0.65"/>`;

  return art(240, 232, s, `${appendix}${pouches}${tenia}`);
}

/** 12. Pancreatic acinus: rosette of wedge-shaped acinar cells with basal nuclei and apical zymogen granules around a central duct. */
export function pancreaticAcinus() {
  const s = studio('pac');
  const cx = 120; const cy = 120;
  // Intercalated duct emerging cleanly toward the right.
  const duct = `<path d="M128 106H226V134H128Z" fill="${s.linear([[0, '#f4e8d2'], [0.45, '#e8d4b2'], [1, '#cbb18a']], [0, 0, 0, 1])}" stroke="#947852" stroke-width="1.35"/>`
    + `<path d="M128 114H226V126H128Z" fill="#faf4e8" stroke="#b89d76" stroke-width="0.9"/>`;

  // Seven plump wedge-shaped acinar secretory cells arranged radially around the central acinar lumen.
  const cellAngles = [34, 82, 130, 178, 226, 274, 322];
  const cells = cellAngles.map((deg) => {
    const a1 = ((deg - 23) * Math.PI) / 180;
    const a2 = ((deg + 23) * Math.PI) / 180;
    const aM = (deg * Math.PI) / 180;
    const rIn = 22; const rOut = 88;
    const p1 = [cx + Math.cos(a1) * rIn, cy + Math.sin(a1) * rIn];
    const p2 = [cx + Math.cos(a1) * rOut, cy + Math.sin(a1) * rOut];
    const pMid = [cx + Math.cos(aM) * (rOut + 10), cy + Math.sin(aM) * (rOut + 10)];
    const p3 = [cx + Math.cos(a2) * rOut, cy + Math.sin(a2) * rOut];
    const p4 = [cx + Math.cos(a2) * rIn, cy + Math.sin(a2) * rIn];
    const d = `M${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Q${f1(pMid[0])} ${f1(pMid[1])} ${f1(p3[0])} ${f1(p3[1])}L${f1(p4[0])} ${f1(p4[1])}Z`;
    const nx = cx + Math.cos(aM) * 66; const ny = cy + Math.sin(aM) * 66;
    const gx1 = cx + Math.cos(aM - 0.14) * 38; const gy1 = cy + Math.sin(aM - 0.14) * 38;
    const gx2 = cx + Math.cos(aM + 0.14) * 38; const gy2 = cy + Math.sin(aM + 0.14) * 38;
    const gx3 = cx + Math.cos(aM) * 30; const gy3 = cy + Math.sin(aM) * 30;
    return `<path d="${d}" fill="${s.dome('#eac27c', { shine: 0.45, shade: 0.24 })}" stroke="#a67c3c" stroke-width="1.3" stroke-linejoin="round"/>`
      + s.ball(nx, ny, 10.5, 9.5, '#6d5ca8', { sw: 0.85, shine: 0.48 })
      + s.ball(gx1, gy1, 4.2, 4.2, '#e07b62', { sw: 0.55 })
      + s.ball(gx2, gy2, 4.2, 4.2, '#e07b62', { sw: 0.55 })
      + s.ball(gx3, gy3, 3.8, 3.8, '#e07b62', { sw: 0.55 });
  }).join('');

  // Central acinar lumen & released digestive enzyme droplets flowing down the duct.
  const lumen = `<circle cx="${cx}" cy="${cy}" r="22" fill="#fbf5ea" stroke="#b59972" stroke-width="1.2"/>`;
  const drops = [[124, 120], [148, 120], [174, 120], [202, 120]].map(([x, y]) => s.ball(x, y, 3.6, 3.6, '#e07b62', { sw: 0.5 })).join('');

  return art(244, 240, s, `${duct}${cells}${lumen}${drops}`);
}

/** 13. Synovial joint cutaway: opposing ivory bone epiphyses, sky-blue articular cartilage, rosy joint capsule, and synovial cavity. */
export function synovialJoint() {
  const s = studio('syj');
  // Outer fibrous joint capsule & rosy inner synovial membrane enclosing the pale-gold synovial fluid cavity.
  const capD = 'M68 58C44 76 42 152 68 172H172C198 152 196 76 172 58Z';
  const capsule = `<path d="${capD}" fill="${s.linear([[0, '#f7cfc5'], [0.5, '#df9388'], [1, '#c2706b']], [0, 0, 1, 0])}" stroke="#944d4f" stroke-width="1.5"/>`
    + `<path d="M76 68C58 84 56 144 76 162H164C184 144 182 84 164 68Z" fill="${s.radial([[0, '#fff9df'], [0.65, '#f6e8b6'], [1, '#e0ca88']], { cx: 0.45, cy: 0.5, r: 0.65 })}" stroke="#c27a72" stroke-width="2.6"/>`;

  // Upper & lower ivory long-bone epiphyses.
  const boneGrad = s.linear([[0, '#e5d9c4'], [0.3, '#fcf8f0'], [0.7, '#ece2cf'], [1, '#c9ba9f']], [0, 0, 1, 0]);
  const topBone = `<path d="M90 10H150V44C150 56 168 68 164 86C160 100 142 104 120 104C98 104 80 100 76 86C72 68 90 56 90 44Z" fill="${boneGrad}" stroke="#9a8b74" stroke-width="1.45" stroke-linejoin="round"/>`;
  const botBone = `<path d="M90 226H150V192C150 180 168 168 164 150C160 136 142 132 120 132C98 132 80 136 76 150C72 168 90 180 90 192Z" fill="${boneGrad}" stroke="#9a8b74" stroke-width="1.45" stroke-linejoin="round"/>`;

  // Smooth sky-blue hyaline articular cartilage caps lining both opposing bone surfaces.
  const topCart = `<path d="M76 86C84 102 102 106 120 106C138 106 156 102 164 86C164 98 148 114 120 114C92 114 76 98 76 86Z" fill="${s.linear([[0, '#d8eef9'], [0.5, '#96cae6'], [1, '#6ba4c9']], [0, 0, 1, 0])}" stroke="#4e80a3" stroke-width="1.2"/>`;
  const botCart = `<path d="M76 150C84 134 102 130 120 130C138 130 156 134 164 150C164 138 148 122 120 122C92 122 76 138 76 150Z" fill="${s.linear([[0, '#d8eef9'], [0.5, '#96cae6'], [1, '#6ba4c9']], [0, 0, 1, 0])}" stroke="#4e80a3" stroke-width="1.2"/>`;

  return art(240, 236, s, `${capsule}${topBone}${botBone}${topCart}${botCart}`);
}

/** 14. Bone remodeling cells: cuboidal osteoblast building osteoid on the left vs. multinucleated osteoclast resorbing a lacuna pit on the right. */
export function boneCells() {
  const s = studio('bcl');
  // Mineralized ivory bone surface across bottom with a scooped-out Howship resorption lacuna under the osteoclast on the right.
  const boneD = 'M10 134H118C134 134 146 156 176 156C206 156 218 134 234 134H246V204H10Z';
  const bone = `<path d="${boneD}" fill="${s.linear([[0, '#f5ecd9'], [0.4, '#e6d8be'], [1, '#c8b698']], [0, 0, 0, 1])}" stroke="#968369" stroke-width="1.45" stroke-linejoin="round"/>`;
  // Fresh golden-cream unmineralized osteoid band laid down by the osteoblasts on the left.
  const osteoid = `<path d="M12 124H116V136H12Z" fill="${s.linear([[0, '#fae8b6'], [1, '#e6c572']], [0, 0, 0, 1])}" stroke="#b59244" stroke-width="1.15"/>`;

  // Left: Two plump cuboidal teal-blue osteoblasts depositing new bone matrix.
  const ob = (x) => `<rect x="${x - 21}" y="82" width="42" height="42" rx="11" fill="${s.radial([[0, '#bfe6de'], [0.48, '#62b0a2'], [1, '#397c72']], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="#2e665e" stroke-width="1.3"/>`
    + s.ball(x, 102, 10.5, 9.5, '#5b4c96', { sw: 0.85, shine: 0.48 });

  // Right: Large dome-shaped multinucleated coral-violet osteoclast with ruffled resorptive border inside the Howship pit!
  const ocD = 'M130 128C128 74 152 50 178 50C204 50 228 74 226 128C222 140 212 146 206 140L198 150L190 140L182 152L174 140L166 150L158 140L150 148L142 138C136 142 132 136 130 128Z';
  const osteoclast = `<path d="${ocD}" fill="${s.radial([[0, '#f7c5be'], [0.46, '#dc7b74'], [0.86, '#b04e52'], [1, '#8c363f']], { cx: 0.36, cy: 0.28, r: 0.80 })}" stroke="#7a2c35" stroke-width="1.45" stroke-linejoin="round"/>`
    + [[158, 92], [182, 80], [202, 98], [176, 110]].map(([x, y]) => s.ball(x, y, 10, 8.5, '#66549e', { sw: 0.85, shine: 0.48 })).join('');

  // Tiny H+/enzyme resorption dots beneath the ruffled border + build/resorb cue arrows.
  const ions = [[156, 152], [172, 155], [188, 154], [202, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#d44b47"/>`).join('');

  return art(256, 212, s, `${bone}${osteoid}${ob(42)}${ob(88)}${osteoclast}${ions}`);
}

export const SOFT_ADVANCED = {
  'cardiac-conduction': cardiacConduction,
  'cardiac-action-potential': cardiacActionPotential,
  'ventilatory-mechanics': ventilatoryMechanics,
  'autonomic-pathway': autonomicPathway,
  'sympathetic-vs-parasympathetic': sympatheticVsParasympathetic,
  'outer-middle-inner-ear': outerMiddleInnerEar,
  'olfactory-epithelium': olfactoryEpithelium,
  'countercurrent-multiplier': countercurrentMultiplier,
  'raas-axis': raasAxis,
  'acid-base-buffer': acidBaseBuffer,
  colon,
  'pancreatic-acinus': pancreaticAcinus,
  'synovial-joint': synovialJoint,
  'bone-cells': boneCells,
};
