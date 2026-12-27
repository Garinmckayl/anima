/**
 * kit/icons/soft-physiology-core.mjs
 * Softly shaded Human Physiology icons covering homeostasis & bioenergetics/thermodynamics,
 * membrane transport & GPCR signaling, adaptive immunity, cardiac mechanics, bone histology,
 * and baroreceptor blood-pressure reflexes. Plain paths, clipPaths and gradients only.
 */
import { tube, tree, smooth, spline, studio, lighter, darker, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

/** Clean softly shaded horizontal phospholipid bilayer strip with optional central gap for transmembrane proteins. */
function bilayer(x0, x1, yMid, halfH = 18, gap = null) {
  let out = '';
  const step = 13.5;
  const count = Math.floor((x1 - x0) / step);
  for (let i = 0; i <= count; i += 1) {
    const x = x0 + (i * (x1 - x0)) / count;
    if (gap && x > gap[0] && x < gap[1]) continue;
    for (const sign of [-1, 1]) {
      const hy = yMid + sign * halfH;
      const tEnd = yMid + sign * 2.2;
      out += `<path d="M${f1(x - 2.3)} ${f1(hy - sign * 4)}Q${f1(x - 3.6)} ${f1(yMid + sign * halfH * 0.45)} ${f1(x - 2.1)} ${f1(tEnd)}M${f1(x + 2.3)} ${f1(hy - sign * 4)}Q${f1(x + 1.0)} ${f1(yMid + sign * halfH * 0.45)} ${f1(x + 2.4)} ${f1(tEnd)}" fill="none" stroke="#b5a389" stroke-width="1.45" stroke-linecap="round"/>`
        + `<circle cx="${f1(x)}" cy="${f1(hy)}" r="5.3" fill="#e5d3b4" stroke="#968162" stroke-width="0.95"/>`
        + `<circle cx="${f1(x - 1.5)}" cy="${f1(hy - 1.6)}" r="1.7" fill="#ffffff" opacity="0.55"/>`;
    }
  }
  return out;
}

/** 1. Negative feedback loop (homeostasis): sensor -> control center -> effector -> inhibitory feedback restoring set-point. */
export function homeostasisFeedback(t = {}) {
  const s = studio('hfb');
  const dark = isDark(t);
  const arcCol = dark ? '#8ea0b2' : '#647485';
  const textCol = dark ? '#eef2f6' : '#1f2428';
  const cx = 120; const cy = 120; const R = 74;

  // Three curved arrows around the feedback circle (top->right, right->left, left->top with inhibitory minus badge).
  const arc = (a1, a2, col) => {
    const r1 = (a1 * Math.PI) / 180; const r2 = (a2 * Math.PI) / 180;
    const x1 = cx + R * Math.cos(r1); const y1 = cy + R * Math.sin(r1);
    const x2 = cx + R * Math.cos(r2); const y2 = cy + R * Math.sin(r2);
    // Tangent direction at a2 (clockwise)
    const tx = -Math.sin(r2); const ty = Math.cos(r2);
    const hx = x2 - tx * 11; const hy = y2 - ty * 11;
    return `<path d="M${f1(x1)} ${f1(y1)}A${R} ${R} 0 0 1 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${col}" stroke-width="4.2" stroke-linecap="round"/>`
      + `<path d="M${f1(x2 + tx * 3)} ${f1(y2 + ty * 3)}L${f1(hx - ty * 6.5)} ${f1(hy + tx * 6.5)}L${f1(hx + ty * 6.5)} ${f1(hy - tx * 6.5)}Z" fill="${col}"/>`;
  };
  const arcs = arc(-56, 2, arcCol) + arc(64, 122, arcCol) + arc(184, 240, '#cf5850');

  // Three softly shaded pill/circle nodes: Sensor (top), Control Center (bottom-right), Effector (bottom-left).
  const node = (x, y, col, label) =>
    s.ball(x, y, 27, 27, col, { sw: 1.4, shine: 0.52, shade: 0.26 })
    + `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">${label}</text>`;

  // Central balance/set-point target + inhibitory "−" badge on the return arrow.
  const center = `<circle cx="${cx}" cy="${cy}" r="18" fill="${dark ? '#232c35' : '#f2f5f8'}" stroke="${arcCol}" stroke-width="1.5" stroke-dasharray="4 3"/>`
    + `<path d="M108 120H132M120 108V132" stroke="${arcCol}" stroke-width="1.8" opacity="0.6"/>`
    + `<circle cx="${cx}" cy="${cy}" r="5.5" fill="#5aa89a"/>`;
  const minus = s.ball(56, 86, 12, 12, '#cf5850', { sw: 1.1, shine: 0.45 })
    + `<path d="M50 86H62" stroke="#ffffff" stroke-width="3.0" stroke-linecap="round"/>`;

  return art(240, 240, s,
    `${arcs}${center}`
    + node(120, 44, '#56a596', 'Sensor')
    + node(186, 158, '#796db5', 'Control')
    + node(54, 158, '#de8852', 'Effector')
    + minus
    + `<text x="120" y="226" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${textCol}" opacity="0.72">Negative feedback</text>`);
}

/** 2. Activation energy diagram: uncatalyzed high Ea hump vs. lowered enzyme-catalyzed Ea pathway. */
export function activationEnergy(t = {}) {
  const s = studio('aen');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M36 28V178H230" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Uncatalyzed reaction pathway (tall coral-red peak) and enzyme-catalyzed pathway (lower teal peak).
  const uncPts = [[44, 114], [74, 114], [96, 82], [116, 40], [136, 78], [162, 150], [186, 156], [220, 156]];
  const catPts = [[44, 114], [76, 114], [100, 96], [118, 82], [136, 98], [160, 150], [186, 156], [220, 156]];
  const uncD = poly(spline(uncPts, 2.5));
  const catD = poly(spline(catPts, 2.5));

  // Shaded reduction in activation energy between the two peaks.
  const bandD = `${uncD}L${spline(catPts, 2.5).reverse().map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}Z`;
  const band = `<path d="${bandD}" fill="#d65650" fill-opacity="0.16"/>`;
  const refLine = `<path d="M44 114H218" fill="none" stroke="${muted}" stroke-width="1.15" stroke-dasharray="4 4" opacity="0.65"/>`;

  // Vertical Ea arrows & ΔG drop arrow.
  const arrows = `<path d="M116 112V46M111 53L116 45L121 53" fill="none" stroke="#d44b47" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M126 112V86M122 92L126 85L130 92" fill="none" stroke="#3f9688" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M204 116V153M199 147L204 154L209 147" fill="none" stroke="#5b88c0" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>`;

  const curves = `<path d="${uncD}" fill="none" stroke="#d44b47" stroke-width="3.6" stroke-linecap="round"/>`
    + `<path d="${catD}" fill="none" stroke="#3f9688" stroke-width="3.8" stroke-dasharray="7 5" stroke-linecap="round"/>`;
  const lbls = `<text x="140" y="54" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="#d44b47">Ea</text>`
    + `<text x="142" y="92" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#3f9688">+Enz</text>`
    + `<text x="218" y="140" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#5b88c0">ΔG</text>`;

  return art(256, 212, s, `${panel}${axes}${refLine}${band}${arrows}${curves}${lbls}`);
}

/** 3. Energy coupling (free-energy gradient): downhill exergonic reaction driving an uphill endergonic step via ATP. */
export function freeEnergyGradient(t = {}) {
  const s = studio('feg');
  const dark = isDark(t);
  const muted = dark ? '#a6b4c2' : '#5a6672';

  // Left downhill exergonic slide (high -> low, crimson-orange) + right uphill endergonic climb (low -> high, teal-blue).
  const leftPath = `<path d="M22 44C62 44 74 166 112 166" fill="none" stroke="#d4564a" stroke-width="6.5" stroke-linecap="round"/>`
    + `<path d="M101 157L114 166L101 175" fill="none" stroke="#d4564a" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rightPath = `<path d="M144 166C182 166 194 58 234 58" fill="none" stroke="#428eb5" stroke-width="6.5" stroke-linecap="round"/>`
    + `<path d="M222 49L236 58L222 67" fill="none" stroke="#428eb5" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Glowing golden ATP coupling wheel bridging the two reactions in the center!
  const wheel = s.ball(128, 114, 28, 28, '#e8b44c', { sw: 1.5, shine: 0.62, shade: 0.25 })
    + `<text x="128" y="119" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" fill="#ffffff">ATP</text>`;
  const coupleArcs = `<path d="M88 94A44 44 0 0 1 168 94" fill="none" stroke="#e0a63b" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>`
    + `<path d="M168 134A44 44 0 0 1 88 134" fill="none" stroke="#e0a63b" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>`;

  // Reactant/product energy spheres.
  const balls = s.ball(28, 44, 11, 11, '#d9584a', { sw: 1.0 }) + s.ball(230, 58, 11, 11, '#4692b8', { sw: 1.0 });
  const lbls = `<text x="58" y="198" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="#d4564a">−ΔG</text>`
    + `<text x="198" y="198" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="#428eb5">+ΔG</text>`
    + `<text x="128" y="24" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">Coupled reactions</text>`;

  return art(256, 212, s, `${coupleArcs}${leftPath}${rightPath}${wheel}${balls}${lbls}`);
}

/** 4. Entropy & diffusion down a concentration gradient: tightly clustered solutes dispersing spontaneously toward equilibrium. */
export function entropyDiffusion(t = {}) {
  const s = studio('ent');
  const dark = isDark(t);
  const bg = dark ? '#1f262e' : '#f4f8fb';
  const border = dark ? '#4b5a69' : '#8da0b2';

  // Softly framed fluid chamber showing gradient background from warm concentrated left to cool dispersed right.
  const box = `<rect x="12" y="34" width="232" height="144" rx="16" fill="${bg}" stroke="${border}" stroke-width="2.0"/>`
    + `<rect x="14" y="36" width="228" height="140" rx="14" fill="${s.linear([[0, '#e67c6e', 0.22], [0.5, '#e67c6e', 0.06], [1, '#6fa8d6', 0.08]], [0, 0, 1, 0])}"/>`;
  // Subtle semi-dashed midpoint divider + spontaneous diffusion arrow.
  const mid = `<path d="M128 38V174" stroke="${border}" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.6"/>`
    + `<path d="M88 106H164M154 96L166 106L154 116" fill="none" stroke="${dark ? '#9ab6cf' : '#4a7294'}" stroke-width="4.0" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>`;

  // Tightly packed solute spheres on the left (low entropy, high [C]) spreading out evenly on the right (high entropy).
  const leftDots = [[34, 58], [50, 52], [66, 62], [38, 76], [56, 74], [74, 80], [32, 96], [48, 92], [64, 98], [38, 114], [54, 118], [72, 122], [34, 136], [50, 140], [68, 146], [42, 158], [62, 160]];
  const rightDots = [[148, 58], [192, 54], [222, 68], [166, 86], [208, 92], [148, 130], [186, 126], [220, 142], [164, 158], [206, 162]];
  const spheres = [...leftDots, ...rightDots].map(([x, y]) => s.ball(x, y, 6.2, 6.2, '#dc6355', { sw: 0.85, shine: 0.62 })).join('');

  const lbl = `<text x="128" y="200" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12.5" font-weight="700" fill="${dark ? '#a6b4c2' : '#566472'}">High → Low [C]  (ΔS &gt; 0)</text>`;
  return art(256, 212, s, `${box}${mid}${spheres}${lbl}`);
}

/** 5. Facilitated passive diffusion: transmembrane channel in a lipid bilayer with solutes moving down their gradient. */
export function passiveDiffusion() {
  const s = studio('pdf');
  const mem = bilayer(14, 242, 108, 22, [96, 160]);

  // Two sculpted teal channel subunits forming an open aqueous pore across the membrane.
  const leftSub = 'M96 72C102 64 118 66 119 78V138C118 150 102 152 96 144C90 132 90 84 96 72Z';
  const rightSub = 'M160 72C154 64 138 66 137 78V138C138 150 154 152 160 144C166 132 166 84 160 72Z';
  const chGrad = s.linear([[0, '#9bd6cb'], [0.4, '#52a396'], [1, '#2f6d64']], [0, 0, 1, 0]);
  const channel = `<path d="${leftSub}" fill="${chGrad}" stroke="#275c55" stroke-width="1.35"/>`
    + `<path d="${rightSub}" fill="${chGrad}" stroke="#275c55" stroke-width="1.35"/>`;

  // Downhill passive flow arrow through the open pore.
  const arrow = `<path d="M128 54V162M119 152L128 164L137 152" fill="none" stroke="#3c8a7d" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.78"/>`;
  // High concentration of golden solutes above the membrane, sparse below.
  const solutes = [[46, 36], [76, 48], [102, 30], [128, 38], [156, 28], [182, 46], [212, 36], [62, 62], [196, 62], [128, 104], [128, 182], [166, 186]].map(([x, y]) =>
    s.ball(x, y, 7.2, 7.2, '#ebb948', { sw: 0.9, shine: 0.65 })).join('');

  return art(256, 212, s, `${mem}${channel}${arrow}${solutes}`);
}

/** 6. Primary active transport: ATP-driven membrane pump moving ions uphill (low -> high concentration). */
export function activeTransport() {
  const s = studio('act');
  const mem = bilayer(14, 242, 104, 22, [94, 162]);

  // Sculpted lavender-violet transmembrane ATPase pump with cytosolic ATP-binding lobe.
  const pumpD = 'M96 68C104 58 152 58 160 68C168 82 168 126 160 140C156 152 142 158 128 156C114 158 100 152 96 140C88 126 88 82 96 68Z';
  const pump = `<path d="${pumpD}" fill="${s.radial([[0, '#d9cdf2'], [0.46, '#9383cc'], [0.88, '#6656a3'], [1, '#4c3e82']], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="#433575" stroke-width="1.45"/>`
    + `<path d="M119 66C124 88 124 120 119 144M137 66C132 88 132 120 137 144" fill="none" stroke="#4c3e82" stroke-width="1.8" opacity="0.5"/>`;

  // Uphill arrow pushing coral ions from low concentration (bottom) to high concentration (top)!
  const arrow = `<path d="M128 164V48M119 58L128 46L137 58" fill="none" stroke="#d44b47" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ions = [[44, 34], [74, 46], [100, 28], [128, 30], [156, 28], [184, 46], [214, 34], [60, 58], [198, 58], [128, 104], [128, 178], [86, 186]].map(([x, y]) =>
    s.ball(x, y, 7.0, 7.0, '#df5c52', { sw: 0.9, shine: 0.6 })).join('');

  // Golden ATP -> ADP energy burst docking on the intracellular pump face (bottom-right).
  const atp = s.ball(178, 166, 17, 15, '#ebb746', { sw: 1.15, shine: 0.62 })
    + `<text x="178" y="170.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#ffffff">ATP</text>`
    + `<path d="M158 150Q166 154 166 158" fill="none" stroke="#d9942c" stroke-width="2.4" stroke-linecap="round"/>`;

  return art(256, 208, s, `${mem}${pump}${arrow}${ions}${atp}`);
}

/** 7. Receptor-mediated endocytosis: clathrin-coated pit capturing purple ligands and budding an intracellular endosome. */
export function endocytosis() {
  const s = studio('enc');
  // Curved plasma membrane invaginating deeply inward (clathrin-coated pit).
  const memPts = [[12, 66], [44, 66], [74, 68], [94, 78], [98, 98], [86, 122], [94, 148], [120, 158], [146, 148], [154, 122], [142, 98], [146, 78], [166, 68], [196, 66], [228, 66]];
  const curve = spline(memPts, 7.5);
  const core = `<path d="${poly(curve)}" fill="none" stroke="#e9dec8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;
  let heads = '';
  for (let i = 0; i < curve.length; i += 1) {
    const [x, y] = curve[i];
    const [ax, ay] = curve[Math.max(0, i - 1)]; const [bx, by] = curve[Math.min(curve.length - 1, i + 1)];
    const l = Math.hypot(bx - ax, by - ay) || 1;
    const nx = -(by - ay) / l; const ny = (bx - ax) / l;
    heads += `<circle cx="${f1(x + nx * 8)}" cy="${f1(y + ny * 8)}" r="3.9" fill="#d9c6a3" stroke="#9b8562" stroke-width="0.75"/>`
      + `<circle cx="${f1(x - nx * 8)}" cy="${f1(y - ny * 8)}" r="3.9" fill="#d9c6a3" stroke="#9b8562" stroke-width="0.75"/>`;
  }
  // Golden clathrin coat triskelia hugging the cytosolic rim of the invaginated pit.
  const coat = `<path d="M80 120C74 148 94 170 120 172C146 170 166 148 160 120" fill="none" stroke="#de9b46" stroke-width="4.2" stroke-dasharray="6 5" stroke-linecap="round"/>`;

  // Y-shaped receptors lining the pit capturing purple cargo ligands.
  const ligands = [[104, 128], [120, 136], [136, 128], [116, 98], [128, 86], [112, 34], [132, 42], [120, 22]].map(([x, y]) =>
    s.ball(x, y, 5.2, 5.2, '#8b76c4', { sw: 0.8, shine: 0.62 })).join('');
  const dnArrow = `<path d="M120 50V104M113 96L120 105L127 96" fill="none" stroke="#7561b0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.68"/>`;

  // Pinched-off endosome vesicle floating inside the cytoplasm at bottom-right.
  const endo = `<circle cx="196" cy="174" r="24" fill="${s.radial([[0, '#f4f0fc'], [0.75, '#ddd4f2'], [1, '#bfb2e2']], { cx: 0.4, cy: 0.35, r: 0.72 })}" stroke="#a89068" stroke-width="5.0"/>`
    + `<circle cx="196" cy="174" r="29" fill="none" stroke="#de9b46" stroke-width="2.4" stroke-dasharray="5 4"/>`
    + [[190, 168], [202, 172], [196, 182]].map(([x, y]) => s.ball(x, y, 4.2, 4.2, '#8b76c4', { sw: 0.65 })).join('');

  return art(240, 212, s, `${core}${heads}${coat}${dnArrow}${ligands}${endo}`);
}

/** 8. G-protein coupled receptor (7-TM): serpentine 7-helix receptor across a lipid bilayer with docked ligand and Gα/Gβγ trimer. */
export function gpcrSignaling() {
  const s = studio('gpc');
  const mem = bilayer(12, 244, 96, 20, [56, 198]);

  // Connecting extracellular & intracellular loops behind the 7 transmembrane helices.
  const loops = `<path d="M74 62Q84 44 94 62M114 62Q124 46 134 62M154 62Q164 44 174 62M94 128Q104 146 114 128M134 128Q144 150 154 128M174 128Q184 146 190 132" fill="none" stroke="#5b4c96" stroke-width="4.2" stroke-linecap="round"/>`;
  // Seven softly shaded cylindrical transmembrane helices (TM1..TM7).
  const hGrad = s.linear([[0, '#d8cdf2'], [0.35, '#8f7ec9'], [0.85, '#5f4f9c'], [1, '#4c3e82']], [0, 0, 1, 0]);
  const helices = [74, 94, 114, 134, 154, 174, 190].map((x, i) => {
    const h = i % 2 ? 68 : 64;
    const y = 96 - h / 2;
    return `<rect x="${x - 6.5}" y="${y}" width="13" height="${h}" rx="6.5" fill="${hGrad}" stroke="#443678" stroke-width="1.15"/>`;
  }).join('');

  // Golden hormone/neurotransmitter ligand docked cleanly in the extracellular binding cleft.
  const ligand = s.ball(124, 40, 13, 10.5, '#f0bc48', { sw: 1.2, shine: 0.65 });
  // Heterotrimeric G-protein complex (Gα teal, Gβ coral, Gγ amber) coupled beneath the intracellular loops.
  const gAlpha = s.ball(112, 168, 22, 17, '#58a89a', { sw: 1.25, shine: 0.52 })
    + `<text x="112" y="172.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="#ffffff">Gα</text>`;
  const gBeta = s.ball(152, 166, 17, 15, '#df766c', { sw: 1.15, shine: 0.5 })
    + `<text x="152" y="170.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="#ffffff">β</text>`;
  const gGamma = s.ball(174, 154, 10.5, 9.5, '#e8ae4c', { sw: 1.0, shine: 0.55 })
    + `<text x="174" y="158" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#ffffff">γ</text>`;

  return art(256, 204, s, `${mem}${loops}${helices}${ligand}${gGamma}${gBeta}${gAlpha}`);
}

/** 9. Lymphocyte (T cell / B cell): round sky-blue leukocyte dominated by a massive spherical purple nucleus and surface receptors. */
export function lymphocyte() {
  const s = studio('lym');
  // Surface TCR/BCR Y-shaped antigen receptors protruding cleanly around the perimeter.
  const recs = Array.from({ length: 10 }, (_, i) => {
    const a = i * 36 + 14;
    const r = (a * Math.PI) / 180;
    const x = 120 + Math.cos(r) * 86; const y = 120 + Math.sin(r) * 86;
    return `<path d="M0 0V-11M-5 -16L0 -11L5 -16" transform="translate(${f1(x)} ${f1(y)}) rotate(${a + 90})" fill="none" stroke="#4e7bb0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');

  // Smooth pale sky-blue cytoplasm rim + massive slightly eccentric dark-violet spherical nucleus (~82% cell volume).
  const cyto = `<circle cx="120" cy="120" r="88" fill="${s.radial([[0, '#eef6fc'], [0.65, '#b8d7ee'], [1, '#84b0d6']], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="#4e78a3" stroke-width="1.6"/>`;
  const nuc = `<circle cx="114" cy="116" r="68" fill="${s.radial([[0, '#a896d6'], [0.46, '#6d5aa6'], [0.88, '#4a3a7c'], [1, '#392b66']], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="#35285e" stroke-width="1.5"/>`
    + `<path d="M76 92C84 68 106 60 128 62C106 70 90 84 82 104Z" fill="#ffffff" opacity="0.22"/>`;

  return art(240, 240, s, `${recs}${cyto}${nuc}`);
}

/** 10. Antigen presentation (APC to T cell): blue APC presenting a golden peptide in MHC-II directly to a lavender T-cell receptor. */
export function antigenPresentation(t = {}) {
  const s = studio('agp');
  const dark = isDark(t);
  // Left antigen-presenting cell (sky-blue dendritic/macrophage edge) and right T-helper cell (lavender).
  const apc = s.ball(44, 108, 56, 62, '#8db8e0', { sw: 1.5, shine: 0.5, shade: 0.24 })
    + s.ball(36, 108, 22, 26, '#5878a8', { sw: 1.0, shine: 0.45 });
  const tcell = s.ball(212, 108, 52, 54, '#a696d6', { sw: 1.5, shine: 0.5, shade: 0.24 })
    + s.ball(218, 108, 34, 36, '#63529c', { sw: 1.0, shine: 0.45 });

  // Teal MHC-II cradle extending from APC (left) + coral TCR extending from T cell (right) + golden peptide antigen between them!
  const mhc = `<path d="M96 98H116V90H124V126H116V118H96Z" fill="${s.linear([[0, '#8dd4c8'], [0.5, '#4da194'], [1, '#2f6e64']], [0, 0, 0, 1])}" stroke="#265952" stroke-width="1.2" stroke-linejoin="round"/>`;
  const tcr = `<path d="M162 98H142V90H134V126H142V118H162Z" fill="${s.linear([[0, '#f5aba2'], [0.5, '#d66058'], [1, '#9e383e']], [0, 0, 0, 1])}" stroke="#7a2930" stroke-width="1.2" stroke-linejoin="round"/>`;
  const peptide = s.ball(129, 108, 9.5, 9.5, '#f2c14b', { sw: 1.15, shine: 0.65 });
  // Co-stimulatory signal dots (CD28 / B7) subtly above/below the MHC–TCR synapse.
  const costim = `<path d="M94 74H122M136 74H164" stroke="#6d8296" stroke-width="4.2" stroke-linecap="round"/>`
    + `<circle cx="129" cy="74" r="5" fill="#77bf86" stroke="#3c7a4c" stroke-width="1.0"/>`;
  const lbls = `<text x="42" y="192" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="${dark ? '#8ebce8' : '#4d759c'}">APC</text>`
    + `<text x="212" y="192" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="${dark ? '#b8a9eb' : '#6a5aa6'}">T cell</text>`
    + `<text x="129" y="148" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="${dark ? '#f0c45c' : '#b88424'}">MHC–Ag–TCR</text>`;

  return art(256, 208, s, `${costim}${apc}${tcell}${mhc}${tcr}${peptide}${lbls}`);
}

/** 11. Frank-Starling curve: stroke volume vs. preload (EDV) with normal, elevated inotropy (+symp), and heart-failure curves. */
export function frankStarling(t = {}) {
  const s = studio('fsc');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M40 28V172H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Rising saturating curves: high inotropy (teal dashed), normal (crimson solid), depressed/heart failure (slate dashed).
  const curve = (yPeak, yEnd) => `M44 168C74 ${f1(168 - (168 - yPeak) * 0.65)} 118 ${f1(yPeak)} 166 ${f1(yPeak)}C194 ${f1(yPeak)} 210 ${f1(yEnd)} 222 ${f1(yEnd)}`;
  const hiCurve = `<path d="${curve(44, 50)}" fill="none" stroke="#45a18f" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round"/>`;
  const normCurve = `<path d="${curve(82, 92)}" fill="none" stroke="#d44b47" stroke-width="4.2" stroke-linecap="round"/>`;
  const loCurve = `<path d="${curve(126, 134)}" fill="none" stroke="#7d8f9f" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round"/>`;

  // Operating point dot on normal curve + subtle vertical upward inotropy arrow.
  const dot = s.ball(118, 92, 5.2, 5.2, '#d44b47', { sw: 0.9 });
  const upArr = `<path d="M138 82V56M133 62L138 55L143 62" fill="none" stroke="#45a18f" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lbls = `<text x="32" y="42" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">SV</text>`
    + `<text x="136" y="191" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${muted}">Preload (EDV)</text>`;

  return art(256, 212, s, `${panel}${axes}${hiCurve}${loCurve}${normCurve}${upArr}${dot}${lbls}`);
}

/** 12. Cardiac pressure-volume loop: LV four-phase cycle (filling, isovolumetric contraction, ejection, isovolumetric relaxation). */
export function pressureVolumeLoop(t = {}) {
  const s = studio('pvl');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M40 28V172H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  // ESPVR diagonal reference line from origin through top-left corner of loop.
  const espvr = `<path d="M56 170L132 34" fill="none" stroke="${muted}" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.72"/>`;

  // Iconic LV PV-loop shape: bottom filling (left->right), right isovolumetric contraction (up), domed ejection (right->left), left isovolumetric relaxation (down).
  const loopD = 'M102 154C128 158 164 156 188 148L188 80C170 46 126 42 102 68Z';
  const loopFill = `<path d="${loopD}" fill="${s.linear([[0, '#d64e4a', 0.26], [1, '#588ec9', 0.14]], [0, 0, 0, 1])}"/>`;
  const loopStroke = `<path d="${loopD}" fill="none" stroke="#d44b47" stroke-width="3.8" stroke-linejoin="round"/>`;

  // Counter-clockwise cycle directional chevrons on the 4 limbs + valve event dots.
  const chevrons = `<path d="M183 118L188 110L193 118M152 49L144 52L151 57M97 108L102 116L107 108M140 151L148 155L140 159" fill="none" stroke="#d44b47" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const corners = [[102, 154], [188, 148], [188, 80], [102, 68]].map(([x, y]) => s.ball(x, y, 4.2, 4.2, '#4a7eb5', { sw: 0.8 })).join('');
  const lbls = `<text x="32" y="42" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${muted}">P</text>`
    + `<text x="136" y="191" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="${muted}">LV Volume</text>`;

  return art(256, 212, s, `${panel}${axes}${espvr}${loopFill}${loopStroke}${chevrons}${corners}${lbls}`);
}

/** 13. Compact bone histology (osteon / Haversian system): concentric lamellae, central Haversian canal with vessels, and osteocytes in lacunae. */
export function boneRemodeling() {
  const s = studio('ost');
  const cx = 120; const cy = 120;
  // Concentric ivory-beige osteon lamellae rings.
  const rings = [
    [98, '#efe5d2', '#a8967c', 1.6],
    [76, '#f6efe0', '#c4b39a', 1.15],
    [54, '#ede2cc', '#c4b39a', 1.15],
    [34, '#f8f2e6', '#b8a58b', 1.15],
  ].map(([r, fill, st, sw]) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.radial([[0, lighter(fill, 0.25)], [0.7, fill], [1, darker(fill, 0.14)]], { cx: 0.38, cy: 0.32, r: 0.78 })}" stroke="${st}" stroke-width="${sw}"/>`).join('');

  // Delicate radiating canaliculi lines connecting the osteocyte lacunae.
  let canaliculi = '';
  for (let i = 0; i < 24; i += 1) {
    const a = (i * 15 * Math.PI) / 180;
    canaliculi += `<path d="M${f1(cx + Math.cos(a) * 20)} ${f1(cy + Math.sin(a) * 20)}L${f1(cx + Math.cos(a) * 94)} ${f1(cy + Math.sin(a) * 94)}" stroke="#bfa98e" stroke-width="0.85" opacity="0.52"/>`;
  }

  // Dark purple spider-like osteocytes tucked in oval lacunae along the concentric rings.
  const osteo = [
    ...Array.from({ length: 6 }, (_, i) => [44, i * 60 + 18]),
    ...Array.from({ length: 10 }, (_, i) => [65, i * 36 + 8]),
    ...Array.from({ length: 12 }, (_, i) => [87, i * 30 + 15]),
  ].map(([r, deg]) => {
    const a = (deg * Math.PI) / 180;
    const x = cx + Math.cos(a) * r; const y = cy + Math.sin(a) * r;
    return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="5.8" ry="2.6" transform="rotate(${deg + 90} ${f1(x)} ${f1(y)})" fill="#6b589e" stroke="#42346e" stroke-width="0.6"/>`;
  }).join('');

  // Central Haversian canal housing an arteriole (red), venule (blue), and nerve fibre (gold).
  const canal = `<circle cx="${cx}" cy="${cy}" r="19" fill="${s.radial([[0, '#805c58'], [0.75, '#593b3b'], [1, '#3d2629']], { cx: 0.45, cy: 0.45, r: 0.65 })}" stroke="#8d7864" stroke-width="1.3"/>`
    + s.ball(cx - 6, cy - 4, 5.2, 5.2, '#d94d48', { sw: 0.7 })
    + s.ball(cx + 6.5, cy + 2, 5.0, 5.0, '#4e7ab5', { sw: 0.7 })
    + s.ball(cx - 1, cy + 8, 3.6, 3.6, '#ebc258', { sw: 0.6 });

  return art(240, 240, s, `${rings}${canaliculi}${osteo}${canal}`);
}

/** 14. Baroreceptor reflex: aortic arch with stretch-sensitive baroreceptor nerve endings ascending to the brainstem medulla. */
export function baroreceptorReflex() {
  const s = studio('bar');
  // Stylized brainstem/medulla hub at top-left receiving the baroreceptor afferent signal.
  const medulla = `<path d="M52 20C74 16 102 22 108 40C112 54 102 72 90 80C76 86 58 84 48 72C36 58 36 26 52 20Z" fill="${s.radial([[0, '#fae0d6'], [0.5, '#e2a69c'], [1, '#b87272']], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="#8d4c54" stroke-width="1.4"/>`
    + s.ball(76, 52, 7.5, 7.5, '#6a5aa8', { sw: 0.9, shine: 0.5 });

  // Softly shaded crimson aortic arch + 3 carotid/subclavian superior branches below.
  const branches = tree([
    [[96, 134, 15], [90, 102, 13], [88, 86, 12]],
    [[122, 128, 13], [122, 98, 11.5], [122, 82, 11]],
    [[148, 134, 13], [152, 104, 11.5], [156, 88, 11]],
  ], '#d14c48', { layers: 6, edge: 1.0, cap: false }).all;
  const arch = tube([[76, 214, 32], [78, 166, 32], [96, 136, 30], [134, 132, 28], [166, 156, 26], [174, 214, 25]], 29, '#d14c48', { layers: 8, edge: 1.25, shade: 0.30, shine: 0.52, cap: false });

  // Golden stretch-sensitive baroreceptor nerve endings wrapped on the aortic arch & carotid sinus ascending to the medulla.
  const nerve = `<path d="M90 106C106 86 116 70 86 56M126 132C142 106 144 74 88 54" fill="none" stroke="#e5b344" stroke-width="3.6" stroke-linecap="round"/>`
    + `<path d="M108 62L98 58L106 52" fill="none" stroke="#c48a20" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  // Spray of mechanosensitive baroreceptor endings embedded in the arch wall + stretch ripple arcs.
  const endings = [[88, 108], [94, 114], [118, 132], [128, 134], [136, 130], [122, 124]].map(([x, y]) =>
    s.ball(x, y, 4.0, 4.0, '#f5cc58', { sw: 0.75, shine: 0.65 })).join('');
  const stretch = `<path d="M110 156Q126 148 142 156M106 164Q126 154 146 164" fill="none" stroke="#ffffff" stroke-width="2.0" stroke-linecap="round" opacity="0.58"/>`;

  return art(240, 232, s, `${branches}${arch}${stretch}${medulla}${nerve}${endings}`);
}

export const SOFT_CORE = {
  'homeostasis-feedback': homeostasisFeedback,
  'activation-energy': activationEnergy,
  'free-energy-gradient': freeEnergyGradient,
  'entropy-diffusion': entropyDiffusion,
  'passive-diffusion': passiveDiffusion,
  'active-transport': activeTransport,
  endocytosis,
  'gpcr-signaling': gpcrSignaling,
  lymphocyte,
  'antigen-presentation': antigenPresentation,
  'frank-starling': frankStarling,
  'pressure-volume-loop': pressureVolumeLoop,
  'bone-remodeling': boneRemodeling,
  'baroreceptor-reflex': baroreceptorReflex,
};
