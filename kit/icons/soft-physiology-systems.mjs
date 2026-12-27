/**
 * kit/icons/soft-systems.mjs
 * Softly shaded Human Physiology icons across endocrine, cardiovascular/respiratory diagnostics,
 * bioenergetics/cell transport, blood/immunity, and sensory/reflex neurophysiology.
 * Plain paths, clipPaths and gradients only (PowerPoint/Illustrator safe).
 */
import { tube, tree, smooth, spline, studio, lighter, darker, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

/** 1. Sagittal eye cutaway: cornea, iris, crystalline lens, vitreous chamber, coral retina, and optic nerve. */
export function eye() {
  const s = studio('sey');
  // Golden-cream optic nerve exiting posteriorly on the right.
  const nerve = tube([[184, 128, 26], [214, 134, 24], [244, 140, 22]], 24, '#e6c57a', { layers: 6, edge: 1.1, shade: 0.28, shine: 0.45, cap: false });
  const vessels = tube([[186, 126, 4.5], [218, 132, 4.2], [244, 137, 3.8]], 4.2, '#d14c48', { layers: 4, edge: 0.4, cap: false })
    + tube([[186, 132, 4.0], [218, 138, 3.8], [244, 143, 3.4]], 3.8, '#4e7ab5', { layers: 4, edge: 0.4, cap: false });

  // Outer sclera globe + anterior bulging translucent blue-tinted cornea on left.
  const globeD = 'M40 82C56 44 92 26 128 28C178 30 212 68 212 118C212 168 176 206 126 208C90 210 54 190 40 152C20 140 20 94 40 82Z';
  const sclera = `<path d="${globeD}" fill="${s.radial([[0, '#ffffff'], [0.65, '#f2eee8'], [1, '#d2cbc4']], { cx: 0.4, cy: 0.32, r: 0.78 })}" stroke="#8c8380" stroke-width="1.5"/>`;

  // Layered interior: dark choroid rim -> warm coral-amber retina -> pale vitreous chamber.
  const retinaD = 'M54 88C68 56 96 42 128 44C168 46 196 76 196 118C196 160 166 190 126 192C94 194 66 178 54 146Z';
  const retina = `<path d="${retinaD}" fill="${s.radial([[0, '#fdf5eb'], [0.76, '#f6e7d4'], [1, '#e8cda8']], { cx: 0.42, cy: 0.42, r: 0.65 })}" stroke="#d66958" stroke-width="6.5" stroke-linejoin="round"/>`
    + `<path d="${retinaD}" fill="none" stroke="#8a3338" stroke-width="1.4" stroke-linejoin="round"/>`;

  // Translucent sky-blue anterior chamber & cornea dome on the left.
  const corneaD = 'M48 76C16 86 16 150 48 160C58 140 58 96 48 76Z';
  const cornea = `<path d="${corneaD}" fill="${s.linear([[0, '#e3f3fc', 0.82], [0.55, '#b6dcf2', 0.56], [1, '#8ec6e6', 0.72]], [0, 0, 1, 1])}" stroke="#6c9cb8" stroke-width="1.4"/>`
    + `<path d="M32 94C25 106 25 128 32 140" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>`;

  // Pigmented blue-teal iris leaves + crystalline biconvex lens held by delicate ciliary zonules.
  const iris = `<path d="M49 78L57 80L56 102L47 100Z" fill="${s.dome('#5c8ec2', { shine: 0.45 })}" stroke="#35577c" stroke-width="1.1"/>`
    + `<path d="M49 158L57 156L56 134L47 136Z" fill="${s.dome('#5c8ec2', { shine: 0.45 })}" stroke="#35577c" stroke-width="1.1"/>`;
  const zonules = `<path d="M58 84L68 92M58 90L66 96M58 152L68 144M58 146L66 140" stroke="#a68f84" stroke-width="1.0" opacity="0.75"/>`;
  const lens = `<ellipse cx="69" cy="118" rx="12" ry="26" fill="${s.radial([[0, '#ffffff'], [0.45, '#d9eef9'], [0.88, '#a6d2ea'], [1, '#85b8d6']], { cx: 0.36, cy: 0.34, r: 0.78 })}" stroke="#5f8da8" stroke-width="1.3"/>`;

  // Optic disc & fovea indentation on posterior retina.
  const disc = `<ellipse cx="192" cy="126" rx="5.5" ry="12" fill="#f2d594" stroke="#b08b46" stroke-width="1.0"/>`;

  return art(254, 234, s, `${nerve}${vessels}${sclera}${retina}${cornea}${zonules}${iris}${lens}${disc}`);
}

/** 2. Hypothalamus and pituitary gland: stalk descending into bilobed anterior (adenohypophysis) & posterior (neurohypophysis). */
export function pituitary() {
  const s = studio('pit');
  // Rosy hypothalamus base at top funneling smoothly down into the infundibular stalk.
  const hypoD = 'M36 22C74 16 166 16 204 22C212 40 204 62 184 74C162 84 140 88 134 114L106 114C100 88 78 84 56 74C36 62 28 40 36 22Z';
  const hypoGrad = s.radial([[0, '#fae0d6'], [0.48, '#e6aba2'], [0.88, '#c27978'], [1, '#a35d62']], { cx: 0.40, cy: 0.28, r: 0.80 });

  // Anterior pituitary lobe (larger, warm coral-rose adenohypophysis on left).
  const antD = 'M116 112C84 106 46 128 46 164C46 200 76 222 108 218C124 216 128 202 126 176C124 148 124 126 116 112Z';
  const antGrad = s.radial([[0, '#f7c2b6'], [0.46, '#df7a72'], [0.88, '#b54d4e'], [1, '#963940']], { cx: 0.36, cy: 0.30, r: 0.80 });

  // Posterior pituitary lobe (paler amber-cream neurohypophysis on right).
  const postD = 'M124 112C154 110 188 130 188 164C188 198 160 218 134 214C122 212 120 198 122 174C124 148 120 126 124 112Z';
  const postGrad = s.radial([[0, '#fdf0d2'], [0.48, '#ebd09a'], [0.88, '#c8a162'], [1, '#ab8449']], { cx: 0.42, cy: 0.30, r: 0.80 });

  // Hypothalamic neurosecretory neurons descending into posterior pituitary + short axons to portal plexus.
  const neurons = `<path d="M150 42C146 66 134 86 136 118C138 144 150 162 154 176M166 46C158 70 142 90 144 122C146 146 160 156 166 166" fill="none" stroke="#855a26" stroke-width="2.0" stroke-linecap="round" opacity="0.72"/>`
    + `<path d="M84 44C90 66 106 84 110 104M102 40C106 64 114 82 116 102" fill="none" stroke="#7d4a52" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>`;
  const somas = [[84, 42], [102, 38], [150, 40], [166, 44]].map(([x, y]) => s.ball(x, y, 5.2, 5.2, '#7d6cb5', { sw: 0.75, shine: 0.5 })).join('');
  // Hypophyseal portal capillary plexus in the anterior lobe.
  const portal = tree([
    [[110, 102, 4.2], [104, 134, 3.8], [92, 160, 3.2], [78, 178, 2.5]],
    [[104, 134, 3.2], [108, 166, 2.8], [100, 192, 2.2]],
    [[92, 160, 2.6], [74, 152, 2.0]],
  ], '#d44c47', { layers: 4, edge: 0.45 }).all;
  const terminals = [[154, 178], [166, 168], [142, 184]].map(([x, y]) => s.ball(x, y, 4.2, 4.2, '#d89b3c', { sw: 0.65 })).join('');

  return art(240, 236, s,
    `<path d="${hypoD}" fill="${hypoGrad}" stroke="${darker('#d68b86', 0.50)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `<path d="${antD}" fill="${antGrad}" stroke="${darker('#df7a72', 0.50)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `<path d="${postD}" fill="${postGrad}" stroke="${darker('#d4b072', 0.50)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `${neurons}${somas}${portal}${terminals}`);
}

/** 3. Endocrine signaling: secretory cell releasing hormones into a capillary to act on a distant target cell with receptors. */
export function endocrineSignaling() {
  const s = studio('end');
  // Secretory endocrine cell on the left (warm coral-peach).
  const secCell = s.ball(44, 62, 34, 30, '#e89b72', { sw: 1.35, shine: 0.52, shade: 0.24 })
    + s.ball(40, 62, 13, 11, '#7a5a9c', { sw: 0.85, shine: 0.45 });
  // Distant target cell on the right (lavender-violet) studded with specific surface receptors.
  const tgtCell = s.ball(212, 62, 34, 30, '#9d8fd0', { sw: 1.35, shine: 0.52, shade: 0.24 })
    + s.ball(216, 62, 13, 11, '#584890', { sw: 0.85, shine: 0.45 });
  // Y-shaped receptors on the target cell facing the vessel.
  const rec = [[182, 74, -55], [190, 86, -32], [206, 92, -8]].map(([x, y, rot]) =>
    `<path d="M0 0V8M-4 12L0 8L4 12" transform="translate(${x} ${y}) rotate(${rot})" fill="none" stroke="#473a78" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

  // Horizontal crimson capillary bloodstream running along the bottom.
  const vessel = `<rect x="12" y="128" width="232" height="44" rx="18" fill="${s.linear([[0, '#ea9288'], [0.22, '#cf504b'], [0.78, '#9d323b'], [1, '#b84e52']], [0, 0, 0, 1])}" stroke="#7a2630" stroke-width="1.45"/>`
    + `<path d="M26 137H230" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.28"/>`;
  // Flowing red blood cells inside the capillary.
  const rbcs = [[68, 152], [134, 146], [196, 154]].map(([x, y]) =>
    `<ellipse cx="${x}" cy="${y}" rx="12" ry="7.5" fill="${s.dome('#d4423f', { shine: 0.42 })}" stroke="#7d1f28" stroke-width="0.9"/><ellipse cx="${x}" cy="${y}" rx="5.5" ry="3" fill="#7d1f28" opacity="0.45"/>`).join('');

  // Golden hormone spheres secreted from left cell -> travelling through blood -> binding target cell receptors.
  const hormones = [[46, 102], [58, 118], [94, 144], [120, 156], [156, 148], [176, 118], [186, 100], [183, 84], [194, 96]].map(([x, y]) =>
    s.ball(x, y, 4.6, 4.6, '#f2c44e', { sw: 0.75, shine: 0.65 })).join('');
  // Subtle directional flow arrows from secretory cell -> bloodstream -> target cell.
  const arrows = `<path d="M46 96V122M41 117L46 123L51 117M106 150H148M143 145L149 150L143 155M194 122V104M189 109L194 103L199 109" fill="none" stroke="#ffffff" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>`;

  return art(256, 188, s, `${vessel}${rbcs}${arrows}${secCell}${tgtCell}${rec}${hormones}`);
}

/** 5. ECG waveform (P-QRS-T): clean theme-aware clinical electrocardiogram trace on a subtle grid card. */
export function ecgWaveform(t = {}) {
  const s = studio('ecg');
  const dark = isDark(t);
  const card = dark ? '#1d242c' : '#fcfaf9';
  const border = dark ? '#384452' : '#d8d2d2';
  const gridCol = dark ? '#382a30' : '#f0d8d8';
  const textCol = dark ? '#a6b4c2' : '#5e6b78';

  const panel = `<rect x="10" y="18" width="236" height="168" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  let grid = '';
  for (let x = 28; x <= 232; x += 20) grid += `M${x} 24V180`;
  for (let y = 36; y <= 176; y += 20) grid += `M16 ${y}H240`;
  const gridEl = `<path d="${grid}" stroke="${gridCol}" stroke-width="1.0"/>`;

  // Crisp P-QRS-T cardiac cycle waveform.
  const trace = 'M20 128H54C60 128 64 114 72 114C80 114 84 128 90 128H104L111 142L122 42L133 158L141 128H160C170 128 178 98 190 98C202 98 208 128 218 128H236';
  const glow = `<path d="${trace}" fill="none" stroke="#d9534f" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.16"/>`;
  const line = `<path d="${trace}" fill="none" stroke="#d64a46" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lbl = `<text x="72" y="106" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="${textCol}">P</text>`
    + `<text x="122" y="34" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="#d64a46">R</text>`
    + `<text x="106" y="156" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${textCol}">Q</text>`
    + `<text x="139" y="172" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${textCol}">S</text>`
    + `<text x="190" y="90" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="${textCol}">T</text>`;

  return art(256, 204, s, `${panel}${gridEl}${glow}${line}${lbl}`);
}

/** 6. Spirometry trace: tidal volume oscillations, inspiratory reserve peak, expiratory reserve trough, and residual volume band. */
export function spirometry(t = {}) {
  const s = studio('spi');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="184" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  // Shaded horizontal volume zones (IRV top, TV middle band, ERV lower, RV bottom).
  const bands = `<rect x="34" y="28" width="198" height="46" fill="#5e97c9" fill-opacity="0.10"/>`
    + `<rect x="34" y="74" width="198" height="32" fill="#5aa89a" fill-opacity="0.16"/>`
    + `<rect x="34" y="106" width="198" height="38" fill="#e0a952" fill-opacity="0.11"/>`
    + `<rect x="34" y="144" width="198" height="36" fill="#9aa6b2" fill-opacity="0.16"/>`;

  const axes = `<path d="M34 26V180H234" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M34 144H232" fill="none" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"/>`;

  // Spirogram curve: 2 tidal breaths -> max inspiration (IRV) -> max expiration (ERV) -> back to tidal breathing.
  const pts = [[38, 102], [48, 78], [58, 102], [68, 78], [78, 102], [90, 74], [108, 32], [122, 62], [136, 138], [150, 140], [164, 102], [174, 78], [184, 102], [194, 78], [204, 102], [214, 78], [224, 102]];
  const trace = `<path d="${poly(spline(pts, 2.5))}" fill="none" stroke="#3f82b5" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lbls = `<text x="226" y="46" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#467eb0">IRV</text>`
    + `<text x="226" y="94" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#3f8c7e">TV</text>`
    + `<text x="226" y="130" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#b8822e">ERV</text>`
    + `<text x="226" y="166" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="${muted}">RV</text>`;

  return art(256, 212, s, `${panel}${bands}${axes}${trace}${lbls}`);
}

/** 7. Oxyhemoglobin dissociation curve: sigmoidal O2 saturation vs PO2 with subtle right-shifted Bohr effect curve. */
export function oxyhemoglobinCurve(t = {}) {
  const s = studio('oxh');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M44 28V174H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M44 42H224" fill="none" stroke="${muted}" stroke-width="1.1" stroke-dasharray="4 4" opacity="0.5"/>`;

  // Hill equation sigmoidal curves: normal (P50 = 27 mmHg) and right-shifted Bohr curve (P50 = 38 mmHg).
  const hill = (p50) => {
    const pts = [];
    for (let i = 0; i <= 40; i += 1) {
      const po2 = (100 * i) / 40;
      const sat = (po2 ** 2.7) / (po2 ** 2.7 + p50 ** 2.7);
      pts.push([44 + (po2 / 100) * 180, 174 - sat * 132]);
    }
    return pts;
  };
  const normalPts = hill(27);
  const bohrPts = hill(39);
  const fillD = `${poly(normalPts)}L224 174L44 174Z`;
  const area = `<path d="${fillD}" fill="${s.linear([[0, '#d64c48', 0.24], [1, '#d64c48', 0.03]], [0, 0, 0, 1])}"/>`;
  const bohrLine = `<path d="${poly(bohrPts)}" fill="none" stroke="#5b8cc4" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" opacity="0.88"/>`;
  const normLine = `<path d="${poly(normalPts)}" fill="none" stroke="#d44b47" stroke-width="4.2" stroke-linecap="round"/>`;
  // Tissue venous point (~40 mmHg, 75%) and arterial alveolar point (~100 mmHg, 98%).
  const dots = s.ball(44 + 0.40 * 180, 174 - 0.75 * 132, 4.8, 4.8, '#5b8cc4', { sw: 0.9 })
    + s.ball(44 + 0.96 * 180, 174 - 0.975 * 132, 5.0, 5.0, '#d44b47', { sw: 0.9 });
  const lbls = `<text x="38" y="46" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="${muted}">100</text>`
    + `<text x="38" y="112" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="${muted}">50</text>`
    + `<text x="136" y="192" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${muted}">PO₂ (mmHg)</text>`;

  return art(256, 212, s, `${panel}${axes}${area}${bohrLine}${normLine}${dots}${lbls}`);
}

/** 8. Enzyme-substrate catalysis: globular teal enzyme with sculpted active-site cleft binding a complementary golden substrate. */
export function enzymeCatalysis() {
  const s = studio('enz');
  // Plump globular teal enzyme with a crisp V/U active-site pocket carved into its upper-right face.
  const enzD = 'M118 44C144 44 166 56 176 74L134 94L152 126L194 114C198 158 166 202 114 204C62 206 24 168 24 122C24 76 66 44 118 44Z';
  const enzGrad = s.radial([[0, '#a6dcd2'], [0.46, '#59a89d'], [0.86, '#397b74'], [1, '#295e5a']], { cx: 0.34, cy: 0.30, r: 0.80 });
  const spec = `<path d="M46 106C50 74 78 58 112 58C84 68 64 84 56 112Z" fill="#ffffff" opacity="0.24"/>`;

  // Complementary golden substrate docking into the active site (split subtly into two future product halves).
  const sub1 = 'M144 86L182 68C194 64 206 72 206 84L172 100Z';
  const sub2 = 'M158 116L208 100C214 112 206 126 194 128L162 122Z';
  const subGrad1 = s.radial([[0, '#fff2c2'], [0.5, '#efc155'], [1, '#c48d2c']], { cx: 0.38, cy: 0.30, r: 0.78 });
  const subGrad2 = s.radial([[0, '#fde2c4'], [0.5, '#e89d52'], [1, '#be6e2c']], { cx: 0.38, cy: 0.30, r: 0.78 });

  // Soft motion arcs indicating catalytic docking & cleavage.
  const motion = `<path d="M196 42C212 46 224 58 226 74M222 138C214 152 202 162 188 166" fill="none" stroke="#8596a6" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="4 5" opacity="0.8"/>`;

  return art(244, 224, s,
    `<path d="${enzD}" fill="${enzGrad}" stroke="${darker('#59a89d', 0.52)}" stroke-width="1.5" stroke-linejoin="round"/>${spec}`
    + `<path d="${sub1}" fill="${subGrad1}" stroke="#9a6b20" stroke-width="1.35" stroke-linejoin="round"/>`
    + `<path d="${sub2}" fill="${subGrad2}" stroke="#955220" stroke-width="1.35" stroke-linejoin="round"/>`
    + motion);
}

/** 9. ATP hydrolysis: adenosine + ribose + three golden-orange phosphate spheres with terminal gamma-Pi cleaving in an energy burst. */
export function atpHydrolysis() {
  const s = studio('atp');
  // Adenine double ring (blue-slate) + ribose pentagon (teal) on left, boldly proportioned for small-grid readability.
  const ade = `<path d="M12 86L30 74L48 86V110L30 122L12 110Z" fill="${s.dome('#6d92c4', { shine: 0.5 })}" stroke="#3e5b85" stroke-width="1.4" stroke-linejoin="round"/>`
    + `<path d="M48 86L66 79L77 98L66 117L48 110Z" fill="${s.dome('#6d92c4', { shine: 0.45 })}" stroke="#3e5b85" stroke-width="1.4" stroke-linejoin="round"/>`;
  const rib = `<path d="M84 91L104 75L124 91L116 117H92Z" fill="${s.dome('#64ab9a', { shine: 0.5 })}" stroke="#386e62" stroke-width="1.4" stroke-linejoin="round"/>`;
  const link = `<path d="M74 98H86M118 96H144M168 96H178" stroke="#6c7885" stroke-width="4.0" stroke-linecap="round"/>`;

  // Alpha and beta phosphates (linked to ADP) + cleaving gamma phosphate on the right with warm energy starburst.
  const burstD = 'M210 26L219 51L244 43L228 65L252 80L228 93L241 118L216 108L206 135L196 108L172 115L187 91L166 77L189 64L179 40L200 52Z';
  const burst = `<path d="${burstD}" fill="${s.radial([[0, '#fff7cc', 0.96], [0.55, '#f6c84e', 0.68], [1, '#e87e34', 0]], { cx: 0.5, cy: 0.5, r: 0.52 })}"/>`;
  const pBall = (x, y, label, col) =>
    s.ball(x, y, 18.5, 18.5, col, { sw: 1.3, shine: 0.62, shade: 0.25 })
    + `<text x="${x}" y="${y + 5.5}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="700" fill="#ffffff">${label}</text>`;

  // High-energy phosphoanhydride cleavage dashed line between beta-P and gamma-P.
  const cleave = `<path d="M180 68L192 126" stroke="#d44b47" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>`;
  const pAlpha = pBall(139, 96, 'P', '#e6a644');
  const pBeta = pBall(174, 96, 'P', '#e68c3e');
  const pGamma = pBall(216, 80, 'Pi', '#dc6344');

  return art(258, 162, s, `${burst}${link}${ade}${rib}${pAlpha}${pBeta}${cleave}${pGamma}`);
}

/** 10. Vesicle exocytosis: curved plasma lipid bilayer fusing with an intracellular secretory vesicle to release cargo spheres. */
export function vesicleExocytosis() {
  const s = studio('vex');
  // Curved plasma membrane bilayer across the middle, invaginating seamlessly into an open omega-shaped fusion pore!
  const memPts = [[12, 86], [42, 86], [70, 88], [90, 98], [94, 118], [80, 140], [84, 170], [120, 186], [156, 170], [160, 140], [146, 118], [150, 98], [170, 88], [198, 86], [228, 86]];
  const curve = spline(memPts, 7.5);
  // Draw hydrophobic core band + paired phospholipid head beads along outer and inner leaflets.
  const core = `<path d="${poly(curve)}" fill="none" stroke="#e9dec8" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  let heads = '';
  for (let i = 0; i < curve.length; i += 1) {
    const [x, y] = curve[i];
    const [ax, ay] = curve[Math.max(0, i - 1)]; const [bx, by] = curve[Math.min(curve.length - 1, i + 1)];
    const l = Math.hypot(bx - ax, by - ay) || 1;
    const nx = -(by - ay) / l; const ny = (bx - ax) / l;
    heads += `<circle cx="${f1(x + nx * 8.5)}" cy="${f1(y + ny * 8.5)}" r="4.1" fill="#d9c6a3" stroke="#9b8562" stroke-width="0.75"/>`
      + `<circle cx="${f1(x - nx * 8.5)}" cy="${f1(y - ny * 8.5)}" r="4.1" fill="#d9c6a3" stroke="#9b8562" stroke-width="0.75"/>`;
  }
  // Intact approaching secretory vesicle at bottom-left for stage context.
  const approach = `<circle cx="44" cy="166" r="24" fill="${s.radial([[0, '#f2faf8'], [0.75, '#d5ece6'], [1, '#b0d8ce']], { cx: 0.4, cy: 0.35, r: 0.72 })}" stroke="#a89068" stroke-width="5.2"/>`
    + [[38, 160], [50, 164], [44, 174]].map(([x, y]) => s.ball(x, y, 4.4, 4.4, '#56ab96', { sw: 0.65 })).join('');

  // Released cargo molecules streaming upward out of the fused omega pore into the extracellular space!
  const cargo = [[112, 152], [128, 156], [120, 134], [114, 114], [128, 102], [104, 62], [122, 46], [140, 60], [116, 26], [134, 34]].map(([x, y]) =>
    s.ball(x, y, 5.4, 5.4, '#56ab96', { sw: 0.8, shine: 0.65 })).join('');
  const upArrow = `<path d="M120 124V72M113 80L120 71L127 80" fill="none" stroke="#469683" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>`;

  return art(240, 208, s, `${approach}${core}${heads}${upArrow}${cargo}`);
}

/** 10. Activated platelets & hemostasis: spiny activated platelets with filopodia and golden fibrin mesh trapping a red blood cell. */
export function platelet() {
  const s = studio('plt');
  // Golden fibrin mesh strands criss-crossing in the background and foreground.
  const fibrinBack = `<path d="M16 74Q120 96 226 62M22 154Q124 128 222 162M68 20Q98 118 76 218M172 24Q148 120 166 216" fill="none" stroke="#d4a644" stroke-width="3.2" stroke-linecap="round" opacity="0.82"/>`
    + `<path d="M16 74Q120 96 226 62M22 154Q124 128 222 162M68 20Q98 118 76 218M172 24Q148 120 166 216" fill="none" stroke="#fff4cc" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>`;

  // Trapped biconcave red blood cell nestled inside the fibrin clot.
  const rbc = `<g transform="translate(148 128) rotate(18)"><ellipse rx="36" ry="26" fill="${s.radial([[0, '#f07e74'], [0.5, '#cc3d3b'], [1, '#8c222a']], { cx: 0.36, cy: 0.3, r: 0.78 })}" stroke="#751d25" stroke-width="1.35"/><ellipse rx="17" ry="11" fill="#7f1d26" opacity="0.46"/></g>`;

  // Activated starry platelets with extending filopodia.
  const star = (cx, cy, r, col) => {
    const arms = Array.from({ length: 7 }, (_, i) => {
      const a = (i * 2 * Math.PI) / 7 + cx * 0.02;
      const len = r * (1.7 + (i % 2) * 0.45);
      return [[cx, cy, r * 0.75], [cx + Math.cos(a) * len * 0.6, cy + Math.sin(a) * len * 0.6, 5.5], [cx + Math.cos(a) * len, cy + Math.sin(a) * len, 2.8]];
    });
    const t = tree(arms, col, { layers: 6, shine: 0.5, shade: 0.24, edge: 0.95 }).all;
    const gran = [[-4, -3], [5, 2], [-1, 6]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="2.2" fill="#6b4e8f" opacity="0.65"/>`).join('');
    return t + gran;
  };
  const fibrinFront = `<path d="M24 114Q122 140 218 104M114 26Q130 124 110 214" fill="none" stroke="#e2b44e" stroke-width="3.6" stroke-linecap="round" opacity="0.88"/>`
    + `<path d="M24 114Q122 140 218 104M114 26Q130 124 110 214" fill="none" stroke="#fff6d4" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>`;

  return art(240, 236, s, `${fibrinBack}${rbc}${star(82, 92, 18, '#c5a2d6')}${star(92, 166, 15, '#d6b0d8')}${star(168, 66, 15, '#c5a2d6')}${fibrinFront}`);
}

/** 11. Spinal reflex arc: sensory afferent entering dorsal horn -> interneuron -> motor efferent to a skeletal muscle effector. */
export function reflexArc() {
  const s = studio('rfx');
  // Compact spinal cord cross-section on upper-left (centered at 86, 86).
  const whiteD = 'M86 30C124 30 154 52 154 84C154 116 124 138 89 138C87.5 125 87.5 118 86 118C84.5 118 84.5 125 83 138C48 138 18 116 18 84C18 52 48 30 86 30Z';
  const grayD = 'M86 74C96 74 101 63 108 50C112 42 122 44 120 53C117 64 114 72 120 80C128 88 130 102 122 112C114 120 101 117 97 106C94 97 92 94 86 94C80 94 78 97 75 106C71 117 58 120 50 112C42 102 44 88 52 80C58 72 55 64 52 53C50 44 60 42 64 50C71 63 76 74 86 74Z';
  const cord = `<path d="${whiteD}" fill="${s.radial([[0, '#fdfaf3'], [0.65, '#efe6d8'], [1, '#d3c5b4']], { cx: 0.4, cy: 0.3, r: 0.78 })}" stroke="#9b8b7c" stroke-width="1.4"/>`
    + `<path d="${grayD}" fill="${s.radial([[0, '#dcb2a2'], [0.6, '#c28b7c'], [1, '#9d685e']], { cx: 0.42, cy: 0.35, r: 0.72 })}" stroke="#875a52" stroke-width="1.2"/>`;

  // Sensory muscle spindle afferent originating from the skeletal muscle belly and entering dorsal horn via DRG soma.
  const sensory = `<path d="M204 162C212 106 196 64 174 56C150 50 132 52 114 58" fill="none" stroke="#d99636" stroke-width="4.0" stroke-linecap="round"/>`
    + s.ball(176, 56, 7.5, 7.5, '#e8b654', { sw: 1.0, shine: 0.55 })
    + `<path d="M192 76L187 66L198 69" fill="none" stroke="#c07d24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Purple interneuron bridging dorsal horn to ventral horn inside the gray matter.
  const inter = `<path d="M112 60C108 74 108 88 112 102" fill="none" stroke="#7c68b8" stroke-width="3.2" stroke-linecap="round"/>`
    + s.ball(109, 78, 4.4, 4.4, '#7c68b8', { sw: 0.75 });

  // Blue-teal motor efferent neuron exiting ventral horn down to the crimson skeletal muscle belly.
  const motor = `<path d="M114 104C138 110 162 122 184 152" fill="none" stroke="#3f7db5" stroke-width="4.0" stroke-linecap="round"/>`
    + s.ball(113, 104, 5.0, 5.0, '#4a88bf', { sw: 0.85 })
    + `<path d="M156 116L164 123L154 125" fill="none" stroke="#2f6496" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Compact crimson skeletal muscle effector at bottom-right.
  const muscle = `<g transform="translate(184 178) rotate(-18)">`
    + `<path d="M-54 0L-34 0M34 0L54 0" stroke="#968786" stroke-width="7.5" stroke-linecap="round"/>`
    + `<path d="M-54 0L-34 0M34 0L54 0" stroke="#eee5d9" stroke-width="5.0" stroke-linecap="round"/>`
    + `<path d="M-38 0C-26 -20 26 -20 38 0C26 20 -26 20 -38 0Z" fill="${s.linear([[0, '#f2a498'], [0.46, '#cf5850'], [0.9, '#98323c']], [0, 0, 0, 1])}" stroke="#7a2a33" stroke-width="1.35"/>`
    + `<path d="M-28 -4C-10 -10 10 -10 28 -4M-28 5C-10 10 10 10 28 5" fill="none" stroke="#75202b" stroke-width="1.2" opacity="0.5"/>`
    + '</g>';

  return art(250, 218, s, `${cord}${muscle}${sensory}${inter}${motor}`);
}

export const SOFT_PHYS_SYSTEMS = {
  eye,
  pituitary,
  'endocrine-signaling': endocrineSignaling,
  'ecg-waveform': ecgWaveform,
  spirometry,
  'oxyhemoglobin-curve': oxyhemoglobinCurve,
  'enzyme-catalysis': enzymeCatalysis,
  'atp-hydrolysis': atpHydrolysis,
  'vesicle-exocytosis': vesicleExocytosis,
  platelet,
  'reflex-arc': reflexArc,
};
