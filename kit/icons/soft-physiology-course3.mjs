/**
 * kit/icons/soft-physiology-course3.mjs
 * Final batch of softly shaded Human Physiology (BIOL 2420) course-topic icons:
 * Muscle & neuro (twitch/summation/tetanus, graded vs. action potential, sensory adaptation,
 * autonomic receptors), cardio/blood/respiratory (hematopoiesis, Poiseuille vasoconstriction,
 * V/Q matching, chemoreceptor breathing control), GI & metabolism (peristalsis vs. segmentation,
 * fed vs. fasting metabolism), endocrine (HPT axis, oxytocin positive feedback), and immunology
 * (primary vs. secondary immune memory, complement MAC lysis).
 * Plain paths, clipPaths and gradients only.
 */
import { studio, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

const arrowHead = (x, y, dx, dy, col, sz = 7) => {
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len; const uy = dy / len;
  const bx = x - ux * sz; const by = y - uy * sz;
  const wx = -uy * (sz * 0.62); const wy = ux * (sz * 0.62);
  return `<path d="M${f1(x)} ${f1(y)}L${f1(bx + wx)} ${f1(by + wy)}L${f1(bx - wx)} ${f1(by - wy)}Z" fill="${col}"/>`;
};

const txt = (x, y, str, col, size = 10, anchor = 'middle', weight = 700) =>
  `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-family="Arial,Helvetica,sans-serif" font-size="${size}" font-weight="${weight}" fill="${col}">${str}</text>`;

/** 1. Muscle twitch, wave summation, unfused tetanus, and fused tetanus force-vs-time curve. */
export function twitchSummationTetanus(t = {}) {
  const s = studio('pc3-tst');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const axisCol = dark ? '#8ea0b5' : '#4a5a6e';
  const curveCol = dark ? '#f08276' : '#c84238';
  const stimCol = dark ? '#7ec8f0' : '#2c78b4';

  const axes = `<path d="M36 22V150H252" fill="none" stroke="${axisCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + arrowHead(36, 18, 0, -1, axisCol, 6)
    + arrowHead(256, 150, 1, 0, axisCol, 6);

  // Force trace: 1) single twitch, 2) wave summation, 3) unfused tetanus (sawtooth), 4) fused smooth tetanus plateau.
  const trace = `<path d="M40 148H46C51 148 54 118 59 118C64 118 68 148 76 148H84`
    + `C89 148 92 118 96 118C99 118 101 128 103 128C106 128 109 98 114 98C119 98 123 148 130 148H136`
    + `C140 148 143 114 146 114C148 114 149 122 151 122C154 122 156 88 159 88C161 88 162 98 164 98C167 98 169 76 172 76C174 76 175 88 177 88C180 88 182 74 185 74C188 74 191 148 196 148`
    + `C201 148 206 46 218 46H236C242 46 245 148 250 148" fill="none" stroke="${curveCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Stimulus frequency ticks along bottom below X-axis.
  const stims = [52, 90, 104, 141, 153, 165, 177, 202, 207, 212, 217, 222, 227, 232]
    .map((x) => `<path d="M${x} 154V163" stroke="${stimCol}" stroke-width="1.8" stroke-linecap="round"/>`).join('');

  const lbls = `<text x="16" y="88" text-anchor="middle" transform="rotate(-90 16 88)" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="${ink}">Tension</text>`
    + txt(58, 110, 'Twitch', ink, 8.8)
    + txt(112, 89, 'Sum', ink, 8.8)
    + txt(166, 66, 'Unfused', ink, 8.8)
    + txt(226, 36, 'Fused tetanus', curveCol, 9.2)
    + txt(144, 180, 'Stimulus frequency →', stimCol, 9.8);

  return art(264, 190, s, `${axes}${trace}${stims}${lbls}`);
}

/** 2. Graded potential (decremental with distance) vs. Action potential (all-or-none constant amplitude). */
export function gradedVsActionPotential(t = {}) {
  const s = studio('pc3-gap');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const gCol = dark ? '#7fd49c' : '#2a8c58';
  const aCol = dark ? '#f27c72' : '#c93c34';
  const divCol = dark ? '#4c5c70' : '#c4cfd9';

  // Top panel: Graded potential shrinking as it spreads along dendrite/soma membrane.
  const topBox = `<rect x="14" y="14" width="236" height="74" rx="10" fill="${dark ? '#1f2934' : '#f4faf6'}" stroke="${dark ? '#385244' : '#cce4d6'}" stroke-width="1.1"/>`
    + `<path d="M26 74H238" stroke="${divCol}" stroke-width="1.2" stroke-dasharray="3 3"/>`
    + `<path d="M30 74C38 74 42 36 52 36C62 36 66 74 78 74H96C104 74 108 50 118 50C128 50 132 74 144 74H164C172 74 176 64 186 64C196 64 200 74 214 74" fill="none" stroke="${gCol}" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M74 42L190 56" stroke="${gCol}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>`
    + txt(132, 29, 'Graded potential (decremental)', gCol, 10);

  // Bottom panel: Action potential maintaining constant full amplitude along axon.
  const botBox = `<rect x="14" y="100" width="236" height="78" rx="10" fill="${dark ? '#2b2024' : '#fdf5f5'}" stroke="${dark ? '#663c40' : '#ebd0d2'}" stroke-width="1.1"/>`
    + `<path d="M26 164H238" stroke="${divCol}" stroke-width="1.2" stroke-dasharray="3 3"/>`
    + `<path d="M30 164H42C46 164 49 122 54 122C59 122 62 170 67 170C72 170 75 164 84 164H108C112 164 115 122 120 122C125 122 128 170 133 170C138 170 141 164 150 164H174C178 164 181 122 186 122C191 122 194 170 199 170C204 170 207 164 220 164" fill="none" stroke="${aCol}" stroke-width="3" stroke-linecap="round"/>`
    + txt(132, 114, 'Action potential (all-or-none)', aCol, 10);

  const lbls = txt(132, 194, 'Distance along membrane →', ink, 9.8);
  return art(264, 202, s, `${topBox}${botBox}${lbls}`);
}

/** 3. Sensory adaptation: constant stimulus producing sustained firing in tonic receptors vs. on/off bursts in phasic receptors. */
export function sensoryAdaptation(t = {}) {
  const s = studio('pc3-sad');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const stimCol = dark ? '#f2c45a' : '#c68814';
  const tonCol = dark ? '#7fd4c4' : '#268476';
  const phaCol = dark ? '#a696ec' : '#644cb8';

  const spikes = (xs, yBase, col) =>
    `<path d="M46 ${yBase}H244" stroke="${col}" stroke-width="1.4" opacity="0.5"/>`
    + xs.map((x) => `<path d="M${x} ${yBase}V${yBase - 22}" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>`).join('');

  // Row 1: Step Stimulus (square pulse ON from x=76 to x=212).
  const stim = `<path d="M46 46H76V24H212V46H244" fill="none" stroke="${stimCol}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<rect x="76" y="24" width="136" height="22" fill="${stimCol}" opacity="0.16"/>`
    + txt(144, 38, 'Constant stimulus', stimCol, 9.5)
    + txt(38, 40, 'Stim', ink, 9.2, 'end');

  // Row 2: Tonic receptor (slowly adapting — fires continuously throughout stimulus).
  const tonXs = [78, 86, 95, 105, 116, 128, 141, 155, 169, 183, 197, 210];
  const tonic = spikes(tonXs, 106, tonCol)
    + txt(38, 102, 'Tonic', tonCol, 9.5, 'end')
    + txt(144, 76, 'Slowly adapting (sustained)', tonCol, 8.8, 'middle', 600);

  // Row 3: Phasic receptor (rapidly adapting — burst at onset and offset, silent in middle).
  const phaXs = [78, 84, 91, 99, 206, 213, 220];
  const phasic = spikes(phaXs, 164, phaCol)
    + txt(38, 160, 'Phasic', phaCol, 9.5, 'end')
    + txt(148, 134, 'Rapidly adapting (on / off)', phaCol, 8.8, 'middle', 600);

  // Subtle vertical onset/offset guide lines.
  const guides = `<path d="M76 48V170M212 48V170" stroke="${dark ? '#5a6a7e' : '#c0cbd6'}" stroke-width="1.1" stroke-dasharray="3 3"/>`;

  return art(260, 184, s, `${guides}${stim}${tonic}${phasic}`);
}

/** 4. Autonomic receptor map: Parasympathetic (ACh -> N -> ACh -> Muscarinic) vs. Sympathetic (ACh -> N -> NE -> α/β). */
export function autonomicReceptors(t = {}) {
  const s = studio('pc3-aur');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const symCol = dark ? '#f28b78' : '#c94b38';
  const paraCol = dark ? '#7fd4c4' : '#268476';

  const row = (y, col, title, nt1, rec1, nt2, rec2) =>
    `<rect x="12" y="${y - 16}" width="38" height="32" rx="8" fill="${s.dome('#7c8ea8', { shine: 0.45 })}" stroke="#44546c" stroke-width="1.1"/>`
    + txt(31, y + 4, 'CNS', '#ffffff', 9.5)
    // Preganglionic axon -> Ganglion (Nicotinic receptor).
    + `<path d="M50 ${y}H94" stroke="${col}" stroke-width="2.8" stroke-linecap="round"/>`
    + arrowHead(99, y, 1, 0, col, 6)
    + txt(73, y - 8, nt1, ink, 8.8)
    + `<circle cx="114" cy="${y}" r="14" fill="${s.dome(col, { shine: 0.5 })}" stroke="#384454" stroke-width="1.2"/>`
    + txt(114, y + 3.5, rec1, '#ffffff', 9.5)
    // Postganglionic axon -> Target effector (Muscarinic or alpha/beta).
    + `<path d="M128 ${y}H176" stroke="${col}" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="5 3"/>`
    + arrowHead(182, y, 1, 0, col, 6)
    + txt(154, y - 8, nt2, ink, 8.8)
    + `<rect x="186" y="${y - 16}" width="62" height="32" rx="10" fill="${s.linear([[0, col], [1, '#3a4a5e']], [0, 0, 1, 1])}" stroke="#344252" stroke-width="1.2"/>`
    + txt(217, y - 1, rec2, '#ffffff', 9.5)
    + txt(217, y + 11, 'Target', '#e8f0f8', 8, 'middle', 500)
    + txt(130, y - 24, title, col, 10.2);

  const sym = row(58, symCol, 'Sympathetic (Adrenergic)', 'ACh', 'N', 'NE', 'α / β');
  const para = row(142, paraCol, 'Parasympathetic (Cholinergic)', 'ACh', 'N', 'ACh', 'M');
  const foot = txt(130, 184, 'N = Nicotinic · M = Muscarinic · α/β = Adrenergic', dark ? '#98aac0' : '#556478', 8.8, 'middle', 600);

  return art(260, 194, s, `${sym}${para}${foot}`);
}

/** 5. Hematopoiesis: Hematopoietic stem cell (HSC) branching into Myeloid and Lymphoid blood cell lineages. */
export function hematopoiesis(t = {}) {
  const s = studio('pc3-hem');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const brCol = dark ? '#7e94ad' : '#6c8098';

  // Top HSC stem cell.
  const hsc = s.ball(130, 28, 17, 17, '#e2a648', { sw: 1.2, shine: 0.6 })
    + txt(130, 31.5, 'HSC', '#3d2404', 9.5);

  // Two progenitor branches: Myeloid (left) and Lymphoid (right).
  const prog = `<path d="M114 38L74 68M146 38L192 68" stroke="${brCol}" stroke-width="2.4" stroke-linecap="round"/>`
    + `<rect x="34" y="68" width="80" height="22" rx="11" fill="${s.dome('#d86c5c', { shine: 0.45 })}" stroke="#882e24" stroke-width="1.1"/>`
    + txt(74, 82.5, 'Myeloid', '#ffffff', 9.8)
    + `<rect x="152" y="68" width="80" height="22" rx="11" fill="${s.dome('#6292cc', { shine: 0.45 })}" stroke="#2e5688" stroke-width="1.1"/>`
    + txt(192, 82.5, 'Lymphoid', '#ffffff', 9.8);

  // Myeloid descendants (RBC, Platelets, Neutrophil, Monocyte).
  const mCells = [
    [28, 'RBC', '#d44842', 11],
    [60, 'Plt', '#d6a452', 7.5],
    [92, 'Neut', '#9a84cc', 11],
    [124, 'Mono', '#58a898', 11.5],
  ];
  const mOut = mCells.map(([x, lbl, col, r]) =>
    `<path d="M74 90L${x} 130" stroke="${brCol}" stroke-width="1.7" stroke-linecap="round"/>`
    + s.ball(x, 142, r, r, col, { sw: 0.9, shine: 0.55 })
    + txt(x, 166, lbl, ink, 8.8)).join('');

  // Lymphoid descendants (B cell, T cell, NK cell).
  const lCells = [
    [164, 'B cell', '#5c94d4', 11],
    [196, 'T cell', '#4ca696', 11],
    [228, 'NK', '#8e6ec4', 11],
  ];
  const lOut = lCells.map(([x, lbl, col, r]) =>
    `<path d="M192 90L${x} 130" stroke="${brCol}" stroke-width="1.7" stroke-linecap="round"/>`
    + s.ball(x, 142, r, r, col, { sw: 0.9, shine: 0.55 })
    + txt(x, 166, lbl, ink, 8.8)).join('');

  const foot = txt(130, 186, 'Bone marrow blood cell lineages', dark ? '#98aac0' : '#556478', 9, 'middle', 600);
  return art(260, 194, s, `${prog}${mOut}${lOut}${hsc}${foot}`);
}

/** 6. Poiseuille's law (Q ~ r^4): Vasoconstriction (1/2 radius -> 1/16 flow) vs. Normal vs. Vasodilation. */
export function poiseuilleVasoconstriction(t = {}) {
  const s = studio('pc3-poi');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const flowCol = dark ? '#7fd4c4' : '#268476';

  const vessel = (cx, rOuter, rInner, title, sub, arrW) =>
    `<circle cx="${cx}" cy="76" r="${rOuter}" fill="${s.radial([[0, '#f2a49c'], [0.6, '#c85048'], [1, '#84241e']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#681a14" stroke-width="1.4"/>`
    + `<circle cx="${cx}" cy="76" r="${rInner}" fill="${s.radial([[0, '#a82620'], [0.7, '#7c1814'], [1, '#58100c']], { cx: 0.45, cy: 0.45, r: 0.85 })}"/>`
    + `<path d="M${cx - 18} 122H${cx + 12}" stroke="${flowCol}" stroke-width="${arrW}" stroke-linecap="round"/>`
    + arrowHead(cx + 18, 122, 1, 0, flowCol, 4.5 + arrW * 0.65)
    + txt(cx, 146, title, ink, 10)
    + txt(cx, 160, sub, dark ? '#98aac0' : '#556478', 8.8, 'middle', 600);

  const v1 = vessel(46, 22, 9, 'Constricted', '½ r → 1/16 Q', 1.8);
  const v2 = vessel(130, 28, 17, 'Normal', '1 r → 1 Q', 3.4);
  const v3 = vessel(216, 35, 25, 'Dilated', '↑ r → ≫ Q', 5.2);
  const hdr = txt(130, 20, 'Poiseuille’s Law (Flow Q ∝ r⁴)', ink, 11);

  return art(264, 174, s, `${hdr}${v1}${v2}${v3}`);
}

/** 7. Pulmonary V/Q matching: hypoxic pulmonary vasoconstriction diverting blood away from poorly ventilated alveoli. */
export function vqMatching(t = {}) {
  const s = studio('pc3-vqm');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';

  // Left: Blocked bronchiole -> hypoxic alveolus (pale violet-gray) -> constricted capillary.
  const airway = `<path d="M128 16V42L72 68M128 42L184 68" fill="none" stroke="#8eb8dc" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M128 16V42L72 68M128 42L184 68" fill="none" stroke="#d8eefc" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`
    // Mucus plug blocking left bronchiole.
    + s.ball(96, 56, 7.5, 6, '#e2a242', { sw: 0.9 });

  const alvL = `<circle cx="64" cy="90" r="24" fill="${s.radial([[0, '#d8dce6'], [0.6, '#9ca8ba'], [1, '#68768c']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#4e5c70" stroke-width="1.35"/>`
    + txt(64, 88, '↓ O₂', '#ffffff', 10)
    + txt(64, 100, 'Hypoxic', '#e8eef5', 8, 'middle', 500);
  const alvR = `<circle cx="192" cy="90" r="26" fill="${s.radial([[0, '#d8f4fc'], [0.6, '#78c4e8'], [1, '#3d8cb8']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#28648a" stroke-width="1.35"/>`
    + txt(192, 88, '↑ O₂', '#ffffff', 10)
    + txt(192, 100, 'Ventilated', '#eefaff', 8, 'middle', 500);

  // Pulmonary arterial inflow splitting at bottom: thin constricted left vessel vs. wide dilated right vessel!
  const vasc = `<path d="M128 168V148C128 134 94 134 64 126" fill="none" stroke="#b85862" stroke-width="3.2" stroke-linecap="round"/>`
    + `<path d="M128 168V148C128 134 162 134 192 126" fill="none" stroke="#d84842" stroke-width="9" stroke-linecap="round"/>`
    + arrowHead(182, 129, 28, -8, '#d84842', 7.5);

  const lbls = txt(64, 148, 'Vasoconstrict', dark ? '#f0a298' : '#a83c34', 9.2)
    + txt(192, 152, '↑ Blood flow', dark ? '#7fd4c4' : '#268072', 9.5)
    + txt(128, 186, 'V/Q Matching (HPV shunt)', ink, 10);

  return art(256, 196, s, `${airway}${vasc}${alvL}${alvR}${lbls}`);
}

/** 8. Chemical control of breathing: CO2/H+ -> central & peripheral chemoreceptors -> medulla -> diaphragm ventilation. */
export function chemoreceptorBreathing(t = {}) {
  const s = studio('pc3-chb');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const fwdCol = dark ? '#7ec4e8' : '#2e74a8';
  const negCol = dark ? '#7fd49c' : '#2a8c58';

  const box = (x, y, w, h, c1, c2, strk, l1, l2) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${s.linear([[0, c1], [1, c2]], [0, 0, 0, 1])}" stroke="${strk}" stroke-width="1.3"/>`
    + txt(x + w / 2, y + 15, l1, '#ffffff', 9.8)
    + txt(x + w / 2, y + 27, l2, '#f0f6fc', 8.2, 'middle', 500);

  const b1 = box(18, 16, 108, 36, '#e28a58', '#b85628', '#8c3c18', '↑ PCO₂ / ↑ H⁺', 'Arterial stimulus');
  const b2 = box(142, 16, 108, 36, '#967ec8', '#644a9c', '#483478', 'Chemoreceptors', 'Medulla & Carotid');
  const b3 = box(142, 86, 108, 36, '#5896cc', '#32669c', '#244b75', 'Medulla DRG', 'Phrenic nerve');
  const b4 = box(18, 86, 108, 36, '#52a898', '#2c786a', '#1e584e', '↑ Ventilation', 'Diaphragm & lungs');

  const arrs = `<path d="M126 34H136" stroke="${fwdCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(141, 34, 1, 0, fwdCol, 6.2)
    + `<path d="M196 52V79" stroke="${fwdCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(196, 84, 0, 1, fwdCol, 6.2)
    + `<path d="M142 104H132" stroke="${fwdCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(127, 104, -1, 0, fwdCol, 6.2)
    + `<path d="M72 86V59" stroke="${negCol}" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>`
    + arrowHead(72, 53, 0, -1, negCol, 6.5)
    + txt(84, 73, '↓ PCO₂', negCol, 9.5, 'start');

  const foot = txt(134, 146, 'Negative-feedback respiratory control', ink, 10);
  return art(266, 158, s, `${b1}${b2}${b3}${b4}${arrs}${foot}`);
}

/** 9. GI motility: Propulsive peristalsis (unidirectional wave) vs. Mixing segmentation (alternating pinch). */
export function peristalsisSegmentation(t = {}) {
  const s = studio('pc3-prs');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const arrCol = dark ? '#7fd4c4' : '#268476';

  // Top: Peristalsis — pinched contraction ring behind a golden-green food bolus pushing it rightward.
  const periTube = `<path d="M20 40C44 40 58 50 72 50C88 50 100 32 126 32C152 32 164 40 238 40V68C164 68 152 76 126 76C100 76 88 58 72 58C58 58 44 68 20 68Z" fill="${s.linear([[0, '#f2b8a8'], [0.5, '#de8c7a'], [1, '#b86252']], [0, 0, 0, 1])}" stroke="#8c4236" stroke-width="1.35"/>`
    + `<ellipse cx="126" cy="54" rx="18" ry="12" fill="${s.dome('#d8a848', { shine: 0.55 })}" stroke="#8c6418" stroke-width="1.1"/>`
    + `<path d="M150 54H188" stroke="${arrCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(194, 54, 1, 0, arrCol, 7)
    + txt(130, 22, 'Peristalsis (propulsion →)', ink, 10.5);

  // Bottom: Segmentation — alternating constricted rings mixing chyme back and forth.
  const segTube = `<path d="M20 124C44 124 52 136 66 136C80 136 88 120 104 120C120 120 128 136 142 136C156 136 164 120 180 120C196 120 204 136 218 136C228 136 234 124 238 124V156C234 156 228 144 218 144C204 144 196 160 180 160C164 160 156 144 142 144C128 144 120 160 104 160C88 160 80 144 66 144C52 144 44 156 20 156Z" fill="${s.linear([[0, '#f2b8a8'], [0.5, '#de8c7a'], [1, '#b86252']], [0, 0, 0, 1])}" stroke="#8c4236" stroke-width="1.35"/>`
    + [104, 180].map((cx) => `<ellipse cx="${cx}" cy="140" rx="13" ry="10" fill="${s.dome('#82b868', { shine: 0.5 })}" stroke="#3e7028" stroke-width="1"/>`).join('')
    + `<path d="M126 140H158" stroke="#f8f2d8" stroke-width="2.2" stroke-linecap="round"/>`
    + arrowHead(161, 140, 1, 0, '#f8f2d8', 5.2)
    + arrowHead(123, 140, -1, 0, '#f8f2d8', 5.2)
    + txt(130, 110, 'Segmentation (mixing ⇄)', ink, 10.5);

  return art(260, 174, s, `${periTube}${segTube}`);
}

/** 10. Fed (absorptive / insulin anabolic) vs. Fasting (post-absorptive / glucagon catabolic) metabolic states. */
export function fedVsFastingMetabolism(t = {}) {
  const s = studio('pc3-fvf');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';

  // Left card: Fed / Absorptive state (teal-green anabolic).
  const fed = `<rect x="12" y="14" width="114" height="162" rx="12" fill="${dark ? '#1c2e2b' : '#eefaf6'}" stroke="${dark ? '#38766a' : '#a8dcd0'}" stroke-width="1.3"/>`
    + `<rect x="22" y="24" width="94" height="24" rx="12" fill="${s.dome('#3e9c8a', { shine: 0.45 })}" stroke="#226658" stroke-width="1"/>`
    + txt(69, 39.5, 'Fed State', '#ffffff', 10.5)
    + txt(69, 66, '↑ Insulin', dark ? '#7fd4c4' : '#1f7a6b', 11)
    + txt(69, 90, '• Glucose uptake', ink, 9, 'middle', 600)
    + txt(69, 108, '• Glycogenesis', ink, 9, 'middle', 600)
    + txt(69, 126, '• Lipogenesis', ink, 9, 'middle', 600)
    + txt(69, 144, '• Protein synthesis', ink, 9, 'middle', 600)
    + txt(69, 165, 'Anabolic / Storage', dark ? '#7fd4c4' : '#26786a', 8.8);

  // Right card: Fasting / Post-absorptive state (warm amber catabolic).
  const fast = `<rect x="136" y="14" width="114" height="162" rx="12" fill="${dark ? '#2e251a' : '#fdf6ec'}" stroke="${dark ? '#8a6234' : '#ebd0a8'}" stroke-width="1.3"/>`
    + `<rect x="146" y="24" width="94" height="24" rx="12" fill="${s.dome('#d88836', { shine: 0.45 })}" stroke="#8c5014" stroke-width="1"/>`
    + txt(193, 39.5, 'Fasting State', '#ffffff', 10.5)
    + txt(193, 66, '↑ Glucagon', dark ? '#f2b868' : '#b86214', 11)
    + txt(193, 90, '• Glycogenolysis', ink, 9, 'middle', 600)
    + txt(193, 108, '• Gluconeogenesis', ink, 9, 'middle', 600)
    + txt(193, 126, '• Lipolysis (FFA)', ink, 9, 'middle', 600)
    + txt(193, 144, '• Ketogenesis', ink, 9, 'middle', 600)
    + txt(193, 165, 'Catabolic / Mobilize', dark ? '#f2b868' : '#a85a14', 8.8);

  return art(262, 188, s, `${fed}${fast}`);
}

/** 11. Hypothalamic-pituitary-thyroid (HPT) axis: TRH -> TSH -> T3/T4 with negative feedback. */
export function hptAxis(t = {}) {
  const s = studio('pc3-hpt');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const fwdCol = dark ? '#7ec4e8' : '#3276a8';
  const negCol = dark ? '#f27c72' : '#c93c34';

  const box = (x, y, w, h, c1, c2, stroke, label, sublabel) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${s.linear([[0, c1], [1, c2]], [0, 0, 0, 1])}" stroke="${stroke}" stroke-width="1.4"/>`
    + txt(x + w / 2, y + 16, label, '#ffffff', 10.8)
    + txt(x + w / 2, y + 29, sublabel, '#f4f8fc', 8.6, 'middle', 500);

  const n1 = box(24, 16, 132, 38, '#9c86cf', '#6b53a3', '#523d82', 'Hypothalamus', 'Cold / metabolic cue');
  const n2 = box(24, 86, 132, 38, '#e89668', '#c46438', '#964724', 'Anterior Pituitary', 'Thyrotrophs');
  const n3 = box(24, 156, 132, 38, '#58a898', '#2e7a6c', '#1e584e', 'Thyroid Gland', 'T₃ & T₄ release');

  const fwd = `<path d="M90 54V79" stroke="${fwdCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(90, 84, 0, 1, fwdCol, 7)
    + txt(102, 73, 'TRH', fwdCol, 10.5, 'start')
    + `<path d="M90 124V149" stroke="${fwdCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(90, 154, 0, 1, fwdCol, 7)
    + txt(102, 143, 'TSH', fwdCol, 10.5, 'start');

  const neg = `<path d="M156 175H204C214 175 218 168 218 158V48C218 38 212 34 202 34H164" fill="none" stroke="${negCol}" stroke-width="2.6" stroke-dasharray="5 3.5" stroke-linecap="round"/>`
    + `<path d="M218 105H164" fill="none" stroke="${negCol}" stroke-width="2.6" stroke-dasharray="5 3.5" stroke-linecap="round"/>`
    + `<path d="M163 28V40M163 99V111" stroke="${negCol}" stroke-width="3" stroke-linecap="round"/>`
    + s.ball(218, 105, 8.5, 8.5, '#d94840', { sw: 0.9 })
    + txt(218, 109, '−', '#ffffff', 13)
    + `<text x="242" y="108" text-anchor="middle" transform="rotate(-90 242 108)" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="${negCol}">Negative feedback</text>`
    + txt(90, 209, '↑ BMR & Thermogenesis', ink, 10);

  return art(256, 218, s, `${n1}${n2}${n3}${fwd}${neg}`);
}

/** 12. Oxytocin positive feedback loop (Ferguson reflex): cervical stretch -> oxytocin -> stronger uterine contractions. */
export function oxytocinPositiveFeedback(t = {}) {
  const s = studio('pc3-oxy');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const ampCol = dark ? '#f28b78' : '#c94534';

  const node = (cx, cy, w, c1, c2, strk, l1, l2) =>
    `<rect x="${cx - w / 2}" y="${cy - 17}" width="${w}" height="34" rx="12" fill="${s.linear([[0, c1], [1, c2]], [0, 0, 0, 1])}" stroke="${strk}" stroke-width="1.3"/>`
    + txt(cx, cy - 2, l1, '#ffffff', 9.8)
    + txt(cx, cy + 10, l2, '#f6f8fc', 8.2, 'middle', 500);

  // Amplifying clockwise positive feedback ring.
  const ring = `<path d="M178 44C212 58 220 96 208 134" fill="none" stroke="${ampCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(205, 141, -14, 30, ampCol, 7.2)
    + `<path d="M148 164H116" fill="none" stroke="${ampCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(109, 164, -1, 0, ampCol, 7.2)
    + `<path d="M52 138C40 96 48 58 82 44" fill="none" stroke="${ampCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(88, 42, 34, -14, ampCol, 7.2);

  // Central glowing "+" amplification badge.
  const plus = s.ball(130, 100, 17, 17, '#e25c4c', { sw: 1.2, shine: 0.55 })
    + txt(130, 107, '+', '#ffffff', 19);

  const nTop = node(130, 34, 118, '#967ec8', '#644a9c', '#483478', 'Posterior Pituitary', '↑ Oxytocin release');
  const nBR = node(202, 164, 100, '#e27868', '#b84438', '#88281e', 'Uterine Smooth M.', 'Stronger contractions');
  const nBL = node(58, 164, 96, '#e2a648', '#b4781c', '#845410', 'Cervical Stretch', 'Mechanoreceptors');

  const lbls = txt(130, 132, 'Positive feedback', ampCol, 9.5)
    + txt(130, 198, 'Amplifies until delivery', ink, 9.5, 'middle', 600);

  return art(260, 206, s, `${ring}${plus}${nTop}${nBR}${nBL}${lbls}`);
}

/** 13. Primary vs. Secondary immune response: slow IgM/IgG primary peak vs. rapid massive IgG memory response. */
export function primaryVsSecondaryImmune(t = {}) {
  const s = studio('pc3-psi');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const axisCol = dark ? '#8ea0b5' : '#4a5a6e';
  const iggCol = dark ? '#7ec4f0' : '#2a72b4';
  const igmCol = dark ? '#f2a664' : '#cc6e1c';

  const axes = `<path d="M38 22V156H246" fill="none" stroke="${axisCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + arrowHead(38, 18, 0, -1, axisCol, 6)
    + arrowHead(250, 156, 1, 0, axisCol, 6);

  // Two antigen exposure arrows at x=54 (1st exposure) and x=144 (2nd exposure).
  const exp = `<path d="M54 172V159M144 172V159" stroke="${dark ? '#f08278' : '#c84238'}" stroke-width="2.2" stroke-linecap="round"/>`
    + arrowHead(54, 157, 0, -1, dark ? '#f08278' : '#c84238', 5.2)
    + arrowHead(144, 157, 0, -1, dark ? '#f08278' : '#c84238', 5.2);

  // IgM trace (amber): small primary peak, small secondary peak.
  const igm = `<path d="M40 154H64C72 154 78 122 86 122C96 122 106 152 126 154H150C156 154 162 132 170 132C180 132 192 152 214 154" fill="none" stroke="${igmCol}" stroke-width="2.6" stroke-linecap="round"/>`;

  // IgG trace (blue): modest primary peak -> MASSIVE rapid secondary memory peak!
  const igg = `<path d="M40 154H74C84 154 92 110 102 110C114 110 124 142 146 144C154 144 162 34 176 34C194 34 210 68 240 82" fill="none" stroke="${iggCol}" stroke-width="3.4" stroke-linecap="round"/>`;

  const lbls = `<text x="16" y="90" text-anchor="middle" transform="rotate(-90 16 90)" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="${ink}">Antibody titer</text>`
    + txt(92, 98, 'Primary', ink, 9.5)
    + txt(184, 24, 'Secondary (Memory)', iggCol, 9.8)
    + txt(224, 68, 'IgG', iggCol, 10)
    + txt(176, 126, 'IgM', igmCol, 9.5)
    + txt(54, 184, '1st Ag', dark ? '#f08278' : '#c84238', 9)
    + txt(144, 184, '2nd Ag', dark ? '#f08278' : '#c84238', 9)
    + txt(224, 184, 'Time', ink, 9.5);

  return art(260, 194, s, `${axes}${exp}${igm}${igg}${lbls}`);
}

/** 14. Complement cascade & Membrane Attack Complex (MAC C5b-9) forming pores that lyse a pathogen. */
export function complementMac(t = {}) {
  const s = studio('pc3-mac');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const waterCol = dark ? '#6ec4f0' : '#267cb8';

  // Curved pathogen membrane across lower half.
  const pathogen = `<path d="M22 140C48 92 204 92 230 140C234 154 228 172 214 176H38C24 172 18 154 22 140Z" fill="${s.radial([[0, '#d8f0c8'], [0.6, '#7cb468'], [1, '#447434']], { cx: 0.36, cy: 0.35, r: 0.85 })}" stroke="#2c5220" stroke-width="1.6"/>`
    + txt(126, 162, 'Pathogen cell (lysis)', '#ffffff', 10.5);

  // C3b opsonin tags docked on left membrane surface.
  const c3b = [56, 76].map((x) => s.ball(x, 106, 6.2, 6.2, '#f0b848', { sw: 0.8 })).join('')
    + txt(52, 86, 'C3b', dark ? '#f4cc6c' : '#9c6c10', 9.5)
    + txt(52, 74, 'Opsonin', ink, 8.5, 'middle', 600);

  // Membrane Attack Complex (MAC, C5b-9): ring of vertical purple-blue cylindrical C9 staves piercing membrane!
  const mac = [110, 118, 126, 134, 142].map((x, i) =>
    `<rect x="${x - 3.5}" y="${76 + Math.abs(i - 2) * 2}" width="7" height="44" rx="3.5" fill="${s.linear([[0, '#b8a6f0'], [0.55, '#6e56b8'], [1, '#443084']], [0, 0, 1, 0])}" stroke="#302064" stroke-width="0.9"/>`).join('')
    + `<ellipse cx="126" cy="78" rx="18" ry="5.5" fill="${dark ? '#281e4a' : '#e6e0fa'}" stroke="#443084" stroke-width="1.2"/>`;

  // Inward osmotic H2O & ion rush arrow plunging straight through the MAC pore!
  const rush = `<path d="M126 32V126" stroke="${waterCol}" stroke-width="3.4" stroke-linecap="round"/>`
    + arrowHead(126, 134, 0, 1, waterCol, 7.8)
    + txt(126, 22, 'H₂O + ions rush in', waterCol, 10)
    + txt(198, 76, 'MAC', dark ? '#c4b2f8' : '#523c98', 11)
    + txt(198, 90, '(C5b–9 pore)', ink, 8.8, 'middle', 600);

  return art(254, 188, s, `${pathogen}${c3b}${mac}${rush}`);
}

export const SOFT_COURSE_PHYS3 = {
  'twitch-summation-tetanus': twitchSummationTetanus,
  'graded-vs-action-potential': gradedVsActionPotential,
  'sensory-adaptation': sensoryAdaptation,
  'autonomic-receptors': autonomicReceptors,
  'hematopoiesis': hematopoiesis,
  'poiseuille-vasoconstriction': poiseuilleVasoconstriction,
  'vq-matching': vqMatching,
  'chemoreceptor-breathing': chemoreceptorBreathing,
  'peristalsis-segmentation': peristalsisSegmentation,
  'fed-vs-fasting-metabolism': fedVsFastingMetabolism,
  'hpt-axis': hptAxis,
  'oxytocin-positive-feedback': oxytocinPositiveFeedback,
  'primary-vs-secondary-immune': primaryVsSecondaryImmune,
  'complement-mac': complementMac,
};
