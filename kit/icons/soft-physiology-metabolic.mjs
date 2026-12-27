/**
 * kit/icons/soft-physiology-metabolic.mjs
 * Softly shaded Human & Exercise Physiology icons covering exercise bioenergetics (VO2max, lactate threshold,
 * substrate crossover, energy systems), cellular metabolism (glycogen, glycolysis, beta-oxidation, GLUT4),
 * thermoregulation, reproductive cycle, taste bud, atherosclerosis, and lymph node anatomy.
 * Plain paths, clipPaths and gradients only (PowerPoint/Illustrator safe).
 */
import { tube, tree, smooth, spline, studio, lighter, darker, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

/** Shared crisp hex ring path for glucose / hexose icons. */
const hexAt = (cx, cy, r = 10) => {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = ((i * 60 - 30) * Math.PI) / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  return `${poly(pts)}Z`;
};

/** 1. VO2max curve: linear rise in oxygen uptake with workload culminating in the VO2max plateau (+ trained athlete shift). */
export function vo2MaxCurve(t = {}) {
  const s = studio('vo2');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M40 28V172H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Trained athlete higher plateau (teal dashed) + baseline VO2max plateau (crimson solid).
  const trainedPts = [[44, 158], [94, 118], [148, 72], [176, 48], [220, 46]];
  const basePts = [[44, 158], [92, 126], [138, 92], [164, 80], [220, 80]];
  const baseD = poly(spline(basePts, 2.5));
  const area = `<path d="${baseD}L220 172L44 172Z" fill="${s.linear([[0, '#d44b47', 0.22], [1, '#d44b47', 0.03]], [0, 0, 0, 1])}"/>`;
  const trained = `<path d="${poly(spline(trainedPts, 2.5))}" fill="none" stroke="#45a18f" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round"/>`;
  const base = `<path d="${baseD}" fill="none" stroke="#d44b47" stroke-width="4.2" stroke-linecap="round"/>`;
  const plateau = `<path d="M44 80H164" fill="none" stroke="#d44b47" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>`;
  const dot = s.ball(164, 80, 5.2, 5.2, '#d44b47', { sw: 0.9 }) + s.ball(178, 47, 4.8, 4.8, '#45a18f', { sw: 0.9 });

  const lbls = `<text x="34" y="42" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">VO₂</text>`
    + `<text x="190" y="71" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#d44b47">VO₂max</text>`
    + `<text x="136" y="191" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">Workload</text>`;

  return art(256, 212, s, `${panel}${axes}${area}${plateau}${trained}${base}${dot}${lbls}`);
}

/** 2. Lactate threshold curve: flat baseline blood lactate inflecting sharply upward past LT (+ rightward trained shift). */
export function lactateThreshold(t = {}) {
  const s = studio('lac');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M40 28V172H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Untrained curve inflecting around x=126 + endurance-trained curve shifted right (x=162).
  const normPts = [[44, 158], [84, 155], [116, 148], [134, 134], [156, 94], [176, 40]];
  const trainPts = [[44, 158], [104, 156], [148, 148], [168, 134], [190, 96], [214, 42]];
  const normD = poly(spline(normPts, 2.5));
  const trainD = poly(spline(trainPts, 2.5));
  const ltGuide = `<path d="M132 136V172" fill="none" stroke="#d98b44" stroke-width="1.6" stroke-dasharray="4 4"/>`;
  const shiftArr = `<path d="M144 118H172M166 113L173 118L166 123" fill="none" stroke="#45a18f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  const curves = `<path d="${trainD}" fill="none" stroke="#45a18f" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round"/>`
    + `<path d="${normD}" fill="none" stroke="#d44b47" stroke-width="4.2" stroke-linecap="round"/>`;
  const dot = s.ball(132, 136, 5.2, 5.2, '#e09444', { sw: 0.9 });
  const lbls = `<text x="34" y="42" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="${muted}">[Lac]</text>`
    + `<text x="116" y="130" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#d98b44">LT</text>`
    + `<text x="136" y="191" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">Intensity (%VO₂max)</text>`;

  return art(256, 212, s, `${panel}${axes}${ltGuide}${curves}${shiftArr}${dot}${lbls}`);
}

/** 3. Substrate crossover plot: declining fat oxidation crossing rising carbohydrate oxidation with exercise intensity. */
export function substrateCrossover(t = {}) {
  const s = studio('sub');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M40 28V172H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Fat oxidation (golden-amber, high at low intensity -> declines) vs. CHO oxidation (crimson, low -> dominates at high intensity).
  const fatD = 'M46 66C84 68 112 88 134 106C158 126 186 146 220 154';
  const choD = 'M46 154C84 148 112 126 134 106C158 84 186 58 220 46';
  const guide = `<path d="M134 106V172" fill="none" stroke="${muted}" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.75"/>`;
  const curves = `<path d="${fatD}" fill="none" stroke="#e2a43b" stroke-width="4.0" stroke-linecap="round"/>`
    + `<path d="${choD}" fill="none" stroke="#d44b47" stroke-width="4.0" stroke-linecap="round"/>`;
  const cross = s.ball(134, 106, 5.6, 5.6, '#6d5ca8', { sw: 1.0, shine: 0.55 });

  const lbls = `<text x="64" y="56" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#d9942c">Fat</text>`
    + `<text x="192" y="42" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#d44b47">CHO</text>`
    + `<text x="136" y="191" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">Exercise intensity</text>`;

  return art(256, 212, s, `${panel}${axes}${guide}${curves}${cross}${lbls}`);
}

/** 4. Exercise energy systems: overlapping ATP-PCr spike, glycolytic peak, and sustained oxidative plateau over duration. */
export function energySystems(t = {}) {
  const s = studio('esy');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M36 28V172H228" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Three classic overlapping bioenergetic curves: ATP-PCr (coral), Glycolytic (gold), Oxidative (teal).
  const pcrD = 'M40 166C46 92 52 44 60 44C68 44 76 128 96 168';
  const glyD = 'M44 168C64 164 82 70 104 70C126 70 144 148 182 168';
  const oxiD = 'M58 168C96 166 128 110 164 98C188 92 208 92 224 94';

  const fills = `<path d="${pcrD}L40 166Z" fill="#d64e4a" fill-opacity="0.18"/>`
    + `<path d="${glyD}L44 168Z" fill="#e5a83e" fill-opacity="0.18"/>`
    + `<path d="${oxiD}L224 170L58 170Z" fill="#46a18f" fill-opacity="0.18"/>`;
  const strokes = `<path d="${pcrD}" fill="none" stroke="#d44b47" stroke-width="3.6" stroke-linecap="round"/>`
    + `<path d="${glyD}" fill="none" stroke="#e2a036" stroke-width="3.6" stroke-linecap="round"/>`
    + `<path d="${oxiD}" fill="none" stroke="#429c8a" stroke-width="3.8" stroke-linecap="round"/>`;

  const lbls = `<text x="64" y="38" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#d44b47">PCr</text>`
    + `<text x="108" y="62" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#cf8a24">Glycolysis</text>`
    + `<text x="192" y="84" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#3a8f7e">Oxidative</text>`
    + `<text x="132" y="191" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">Duration</text>`;

  return art(256, 212, s, `${panel}${axes}${fills}${strokes}${lbls}`);
}

/** 5. Glycogen granule: concentric radial tree of branched golden glucose polymers radiating from a central glycogenin core. */
export function glycogenGranule() {
  const s = studio('gly');
  const cx = 120; const cy = 120;
  let links = ''; let beads = '';

  // 4 tiers of branching glucose chains (alpha-1,4 chains + alpha-1,6 branch points).
  const addNode = (x, y, r, col) => { beads += s.ball(x, y, r, r, col, { sw: 0.75, shine: 0.62 }); };
  const addLink = (x1, y1, x2, y2) => { links += `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="#b88636" stroke-width="2.2" stroke-linecap="round"/>`; };

  for (let i = 0; i < 6; i += 1) {
    const a0 = (i * 60 + 15) * (Math.PI / 180);
    const x1 = cx + Math.cos(a0) * 32; const y1 = cy + Math.sin(a0) * 32;
    addLink(cx, cy, x1, y1); addNode(x1, y1, 6.2, '#ebb94d');
    for (const d1 of [-0.34, 0.34]) {
      const a1 = a0 + d1;
      const x2 = cx + Math.cos(a1) * 58; const y2 = cy + Math.sin(a1) * 58;
      addLink(x1, y1, x2, y2); addNode(x2, y2, 6.0, '#e6a642');
      for (const d2 of [-0.20, 0.20]) {
        const a2 = a1 + d2;
        const x3 = cx + Math.cos(a2) * 84; const y3 = cy + Math.sin(a2) * 84;
        addLink(x2, y2, x3, y3); addNode(x3, y3, 5.5, '#f2c75c');
        const x4 = cx + Math.cos(a2) * 98; const y4 = cy + Math.sin(a2) * 98;
        addLink(x3, y3, x4, y4); addNode(x4, y4, 4.6, '#f6d67a');
      }
    }
  }
  // Central teal glycogenin primer protein core.
  const core = s.ball(cx, cy, 18, 17, '#58a89a', { sw: 1.35, shine: 0.52, shade: 0.26 });

  return art(240, 240, s, `${links}${beads}${core}`);
}

/** 6. Glycolysis schematic: 6-carbon glucose hexagon splitting into two 3-carbon pyruvates with net 2 ATP & 2 NADH outputs. */
export function glycolysis(t = {}) {
  const s = studio('glc');
  const dark = isDark(t);
  const lineCol = dark ? '#92a4b6' : '#5e6d7c';

  // Top 6-carbon Glucose hexagon (golden-amber).
  const glu = `<path d="${hexAt(120, 38, 25)}" fill="${s.dome('#ebb948', { shine: 0.55, shade: 0.24 })}" stroke="#9c7022" stroke-width="1.45" stroke-linejoin="round"/>`
    + `<text x="120" y="42.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">C₆</text>`;

  // Central cleavage flow splitting cleanly into two 3-carbon Pyruvate nodes below.
  const flow = `<path d="M120 66V116M120 116L68 158M120 116L172 158" fill="none" stroke="${lineCol}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M65 148L67 160L79 158M175 148L173 160L161 158" fill="none" stroke="${lineCol}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Side output badges: net 2 ATP (left, warm coral-gold) and 2 NADH (right, sky-blue).
  const outBranches = `<path d="M120 96Q90 96 68 96M120 96Q150 96 172 96" fill="none" stroke="${lineCol}" stroke-width="2.4" stroke-dasharray="4 3"/>`;
  const atpBadge = s.ball(44, 96, 28, 17, '#e58844', { sw: 1.2, shine: 0.5 })
    + `<text x="44" y="100" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">2 ATP</text>`;
  const nadhBadge = s.ball(196, 96, 30, 17, '#4f86bd', { sw: 1.2, shine: 0.5 })
    + `<text x="196" y="100" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#ffffff">2 NADH</text>`;

  // Bottom two 3-carbon Pyruvate pills.
  const pyr = (x) => s.ball(x, 184, 34, 20, '#58a89a', { sw: 1.3, shine: 0.5 })
    + `<text x="${x}" y="188.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#ffffff">Pyruvate</text>`;

  return art(240, 218, s, `${outBranches}${flow}${glu}${atpBadge}${nadhBadge}${pyr(64)}${pyr(176)}`);
}

/** 7. Fatty acid beta-oxidation: zig-zag acyl-CoA chain feeding into a mitochondrial spiral cleaving off 2C Acetyl-CoA units. */
export function betaOxidation(t = {}) {
  const s = studio('box');
  const dark = isDark(t);
  const chainCol = dark ? '#e5b868' : '#c98e34';

  // Long zig-zag fatty acyl chain descending from top-left toward the cleavage spiral.
  const chainPts = [[24, 34], [44, 52], [64, 34], [84, 52], [104, 34], [124, 52], [144, 34], [164, 52]];
  const chain = `<path d="${poly(chainPts)}" fill="none" stroke="${chainCol}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`
    + chainPts.map(([x, y]) => s.ball(x, y, 5.2, 5.2, '#ebb948', { sw: 0.8, shine: 0.6 })).join('');
  // CoA cap on the right end + dashed beta-cleavage scissor mark.
  const coa = s.ball(192, 52, 22, 14, '#7d6cb5', { sw: 1.15, shine: 0.5 })
    + `<text x="192" y="56" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#ffffff">CoA</text>`
    + `<path d="M134 20V68" stroke="#d44b47" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/>`;

  // Cyclic beta-oxidation spiral loop underneath yielding Acetyl-CoA + NADH / FADH2!
  const loop = `<path d="M134 80C176 80 198 110 192 142C186 172 152 186 118 182C86 178 64 152 70 120C74 100 92 86 112 82" fill="none" stroke="#52a194" stroke-width="4.4" stroke-linecap="round"/>`
    + `<path d="M104 76L115 82L106 90" fill="none" stroke="#52a194" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  const acetyl = s.ball(132, 132, 34, 20, '#df7458', { sw: 1.25, shine: 0.5 })
    + `<text x="132" y="136" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">Acetyl-CoA</text>`;
  const nadh = s.ball(52, 152, 26, 15, '#4f86bd', { sw: 1.0, shine: 0.5 })
    + `<text x="52" y="156" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#ffffff">NADH</text>`;
  const fadh = s.ball(202, 166, 28, 15, '#5ca878', { sw: 1.0, shine: 0.5 })
    + `<text x="202" y="170" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#ffffff">FADH₂</text>`;

  return art(244, 204, s, `${chain}${coa}${loop}${acetyl}${nadh}${fadh}`);
}

/** 8. GLUT4 translocation: intracellular vesicles delivering teal GLUT4 transporters to the plasma membrane to import glucose. */
export function glut4Translocation() {
  const s = studio('gl4');
  // Top horizontal lipid bilayer plasma membrane with gap for docked GLUT4 transporter.
  let mem = '';
  for (let i = 0; i <= 17; i += 1) {
    const x = 14 + i * 13.4;
    if (x > 98 && x < 158) continue;
    for (const sign of [-1, 1]) {
      const hy = 78 + sign * 17;
      mem += `<path d="M${f1(x - 2)} ${f1(hy - sign * 4)}V${f1(78 + sign * 2)}M${f1(x + 2)} ${f1(hy - sign * 4)}V${f1(78 + sign * 2)}" stroke="#b5a389" stroke-width="1.4" stroke-linecap="round"/>`
        + `<circle cx="${f1(x)}" cy="${f1(hy)}" r="4.8" fill="#e5d3b4" stroke="#968162" stroke-width="0.9"/>`;
    }
  }

  // Docked teal GLUT4 channel in the plasma membrane importing golden glucose hexagons from above.
  const glutGrad = s.linear([[0, '#9bd6cb'], [0.45, '#52a396'], [1, '#2f6d64']], [0, 0, 1, 0]);
  const glut = `<rect x="102" y="50" width="20" height="56" rx="9" fill="${glutGrad}" stroke="#265a52" stroke-width="1.3"/>`
    + `<rect x="134" y="50" width="20" height="56" rx="9" fill="${glutGrad}" stroke="#265a52" stroke-width="1.3"/>`;
  const glus = [[92, 24], [128, 24], [164, 24], [128, 78], [128, 134]].map(([x, y]) =>
    `<path d="${hexAt(x, y, 10.5)}" fill="${s.dome('#f0bc48', { shine: 0.58 })}" stroke="#9c7022" stroke-width="1.15" stroke-linejoin="round"/>`).join('');
  const inArrow = `<path d="M128 38V116M121 108L128 117L135 108" fill="none" stroke="#c98e2c" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Intracellular GLUT4 storage vesicle translocating upward toward the plasma membrane!
  const ves = `<circle cx="62" cy="176" r="28" fill="${s.radial([[0, '#f4faf8'], [0.75, '#dceee9'], [1, '#b8ddd4']], { cx: 0.38, cy: 0.34, r: 0.72 })}" stroke="#a89068" stroke-width="4.5"/>`
    + [[-20, -18, -45], [20, -18, 45], [0, -28, 0]].map(([dx, dy, rot]) =>
      `<rect x="${62 + dx - 5}" y="${176 + dy - 8}" width="10" height="16" rx="4" transform="rotate(${rot} ${62 + dx} ${176 + dy})" fill="${glutGrad}" stroke="#265a52" stroke-width="0.95"/>`).join('');
  const transArrow = `<path d="M76 144Q86 124 98 114M88 114L99 113L96 124" fill="none" stroke="#3c8a7d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Second vesicle on right (insulin / contraction trigger cue).
  const insBadge = s.ball(200, 166, 26, 17, '#8d79c4', { sw: 1.2, shine: 0.5 })
    + `<text x="200" y="170" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#ffffff">Insulin</text>`
    + `<path d="M174 166H104" stroke="#8d79c4" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/>`;

  return art(256, 214, s, `${mem}${glut}${inArrow}${glus}${ves}${transArrow}${insBadge}`);
}

/** 9. Ovarian cycle: ovarian cortex cutaway tracing follicular development -> ovulation -> golden corpus luteum -> corpus albicans. */
export function ovarianCycle() {
  const s = studio('ovc');
  // Plump oval rosy-peach ovary silhouette with subtle ovulation rupture notch at upper-right.
  const ovD = 'M22 124C20 68 62 32 120 34C152 35 174 46 188 62C194 74 212 88 214 114C218 164 176 206 118 206C62 206 24 176 22 124Z';
  const ovGrad = s.radial([[0, '#fbe2d8'], [0.55, '#e8ada2'], [0.90, '#c97e7a'], [1, '#ab6264']], { cx: 0.36, cy: 0.32, r: 0.80 });

  // Counter-clockwise progression inside the ovary:
  // 1. Primordial follicles (left)
  const prim = [[52, 108], [46, 126], [58, 142]].map(([x, y]) => s.ball(x, y, 6.5, 6.5, '#d9889e', { sw: 0.8 }) + `<circle cx="${x}" cy="${y}" r="2.4" fill="#6d5ca8"/>`).join('');
  // 2. Growing secondary follicle (bottom-left)
  const sec = s.ball(82, 166, 17, 17, '#e290a6', { sw: 1.1, shine: 0.45 }) + s.ball(82, 166, 7.5, 7.5, '#9d88cf', { sw: 0.8 });
  // 3. Mature Graafian follicle with fluid antrum (bottom-right)
  const graaf = s.ball(146, 164, 24, 22, '#e290a6', { sw: 1.15 })
    + `<ellipse cx="142" cy="166" rx="14" ry="12" fill="#d8ecf8" stroke="#7aa4c2" stroke-width="0.9"/>`
    + s.ball(156, 158, 7.5, 7.5, '#8c76c4', { sw: 0.8 });
  // 4. Ovulation: oocyte + cumulus bursting cleanly out at upper-right!
  const ovul = `<circle cx="206" cy="54" r="16" fill="${s.radial([[0, '#fff5d6'], [0.65, '#f2d07e'], [1, '#d8a648']], { cx: 0.38, cy: 0.32, r: 0.72 })}" stroke="#b0802e" stroke-width="1.2" stroke-dasharray="4 3"/>`
    + s.ball(206, 54, 8.5, 8.5, '#8c76c4', { sw: 0.9, shine: 0.55 })
    + `<path d="M178 82L194 66" stroke="#c96b6b" stroke-width="2.4" stroke-dasharray="4 3" stroke-linecap="round"/>`;
  // 5. Golden scalloped corpus luteum (top-center) & pale corpus albicans (upper-left).
  const luteumPts = Array.from({ length: 16 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 16; const r = i % 2 ? 23 : 18.5;
    return [122 + Math.cos(a) * r, 74 + Math.sin(a) * r];
  });
  const luteum = `<path d="${smooth(luteumPts)}" fill="${s.radial([[0, '#fff0b8'], [0.55, '#ecc258'], [1, '#c48f2e']], { cx: 0.38, cy: 0.32, r: 0.75 })}" stroke="#9c6e22" stroke-width="1.2"/>`
    + `<circle cx="122" cy="74" r="7" fill="#d97f78" opacity="0.65"/>`;
  const albicans = s.ball(72, 78, 12, 10, '#f4ede4', { rot: -20, sw: 1.0, shine: 0.5 });

  // Subtle internal cycle guide arc.
  const guide = `<path d="M62 152Q106 184 152 162M164 134Q178 106 168 88M98 70Q76 72 60 92" fill="none" stroke="#9e545c" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.55"/>`;

  return art(240, 224, s, `<path d="${ovD}" fill="${ovGrad}" stroke="${darker('#c97e7a', 0.50)}" stroke-width="1.5"/>${guide}${prim}${sec}${graaf}${luteum}${albicans}${ovul}`);
}

/** 11. Menstrual hormone cycle plot: 28-day endocrine traces showing Day-14 LH surge, estrogen peak, and luteal progesterone dome. */
export function hormoneCyclePlot(t = {}) {
  const s = studio('hcp');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="14" width="236" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M34 28V172H230" fill="none" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M132 32V172" fill="none" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65"/>`;

  // Sharp coral LH surge at Day 14 (x=132).
  const lhPts = [[38, 154], [86, 152], [116, 146], [126, 98], [132, 36], [138, 96], [148, 148], [186, 154], [224, 154]];
  // Violet Estrogen: pre-ovulatory peak + secondary luteal bump.
  const estPts = [[38, 146], [78, 134], [110, 86], [122, 76], [138, 124], [164, 114], [186, 108], [210, 136], [224, 148]];
  // Teal Progesterone: flat follicular phase -> prominent luteal dome (Days 15-26).
  const progPts = [[38, 162], [118, 162], [142, 142], [168, 86], [186, 78], [206, 118], [224, 160]];

  const curves = `<path d="${poly(spline(estPts, 2.5))}" fill="none" stroke="#8975c4" stroke-width="3.4" stroke-linecap="round"/>`
    + `<path d="${poly(spline(progPts, 2.5))}" fill="none" stroke="#45a18f" stroke-width="3.6" stroke-linecap="round"/>`
    + `<path d="${poly(spline(lhPts, 2.5))}" fill="none" stroke="#d64d47" stroke-width="3.6" stroke-linecap="round"/>`;

  const lbls = `<text x="144" y="44" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#d64d47">LH</text>`
    + `<text x="98" y="74" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#8975c4">E₂</text>`
    + `<text x="190" y="70" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#3c9281">P₄</text>`
    + `<text x="132" y="191" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${muted}">Day 14 (Ovulation)</text>`;

  return art(256, 212, s, `${panel}${axes}${curves}${lbls}`);
}

/** 12. Taste bud: onion-shaped gustatory receptor rosette embedded in lingual epithelium with apical taste pore & afferent nerves. */
export function tasteBud() {
  const s = studio('tbd');
  // Stratified rosy lingual epithelium flanking left and right of the recessed apical taste pore.
  const leftEpi = 'M14 58H96C84 74 64 96 64 134C64 166 78 184 96 190H14Z';
  const rightEpi = 'M226 58H144C156 74 176 96 176 134C176 166 162 184 144 190H226Z';
  const epiGrad = s.linear([[0, '#f7cfc5'], [0.55, '#e29e94'], [1, '#c47b76']], [0, 0, 0, 1]);

  // Elongated banana/onion-shaped gustatory receptor cells (teal) and supporting cells (peach) converging on the apical taste pore.
  const cell = (dx, col, nucY) => {
    const d = `M${120 + dx * 0.25} 62C${120 + dx * 1.4} 90 ${120 + dx * 1.45} 152 ${120 + dx * 0.35} 186C${120 + dx * 0.1} 158 ${120 + dx * 0.1} 92 ${120 + dx * 0.25} 62Z`;
    return `<path d="${d}" fill="${s.dome(col, { shine: 0.45, shade: 0.24 })}" stroke="${darker(col, 0.48)}" stroke-width="1.2" stroke-linejoin="round"/>`
      + s.ball(120 + dx * 0.72, nucY, 5.5, 9.5, '#6857a0', { sw: 0.7 });
  };
  const centerCell = `<path d="M120 60C132 94 132 152 120 188C108 152 108 94 120 60Z" fill="${s.dome('#5ba99c', { shine: 0.48 })}" stroke="#2f6b62" stroke-width="1.2"/>`
    + s.ball(120, 134, 6.2, 10, '#5a4a92', { sw: 0.75 });

  // Apical microvilli (taste hairs) projecting through the taste pore + golden taste molecules above + afferent nerves below.
  const hairs = [-8, -4, 0, 4, 8].map((dx) => `<path d="M${120 + dx} 64L${120 + dx * 1.3} 46" stroke="#367a6e" stroke-width="2.0" stroke-linecap="round"/>`).join('');
  const tastants = [[102, 30, '#ebb948'], [120, 22, '#df6b5c'], [138, 32, '#8d79c4']].map(([x, y, c]) => s.ball(x, y, 5.4, 5.4, c, { sw: 0.8, shine: 0.65 })).join('');
  const nerves = tree([
    [[120, 224, 7.5], [120, 198, 6.5], [96, 178, 4.5]],
    [[120, 198, 6.0], [120, 178, 4.5]],
    [[120, 198, 6.0], [144, 178, 4.5]],
  ], '#e6bd58', { layers: 5, edge: 0.85 }).all;

  return art(240, 234, s,
    `<path d="${leftEpi}" fill="${epiGrad}" stroke="#9a5957" stroke-width="1.35"/>`
    + `<path d="${rightEpi}" fill="${epiGrad}" stroke="#9a5957" stroke-width="1.35"/>`
    + `${nerves}${hairs}`
    + cell(-34, '#ebb894', 128) + cell(34, '#ebb894', 128)
    + cell(-18, '#5ba99c', 142) + cell(18, '#5ba99c', 142)
    + centerCell + tastants);
}

/** 13. Atherosclerosis (arterial plaque): cross-section of artery narrowed by a golden lipid-core plaque and fibrous cap. */
export function arterialPlaque() {
  const s = studio('plq');
  const cx = 120; const cy = 120;
  // Concentric artery cross-section wall: adventitia, muscular media, intima, and deep crimson lumen.
  const wall = `<circle cx="${cx}" cy="${cy}" r="98" fill="${s.dome('#f0c2b6', { shine: 0.4, shade: 0.22 })}" stroke="#944c4e" stroke-width="1.5"/>`
    + `<circle cx="${cx}" cy="${cy}" r="84" fill="${s.dome('#d86c64', { shine: 0.36, shade: 0.24 })}" stroke="#8e343b" stroke-width="1.3"/>`
    + `<circle cx="${cx}" cy="${cy}" r="66" fill="${s.radial([[0, '#6e1b26'], [0.7, '#992831'], [1, '#b83b40']], { cx: 0.45, cy: 0.45, r: 0.65 })}" stroke="#751d26" stroke-width="1.2"/>`;

  // Large eccentric golden-yellow lipid-rich atherosclerotic plaque encroaching from the lower-right into the lumen!
  const plaqueD = 'M72 168C96 188 148 188 172 160C190 138 190 96 172 72C154 78 134 94 122 114C108 136 90 152 72 168Z';
  const plaque = `<path d="${plaqueD}" fill="${s.radial([[0, '#fff2ba'], [0.55, '#ecc254'], [1, '#c48d2c']], { cx: 0.52, cy: 0.55, r: 0.65 })}" stroke="#9a6b20" stroke-width="1.3"/>`;
  // Pale fibrous cap separating the lipid core from the narrowed blood lumen + foamy macrophages inside core.
  const cap = `<path d="M72 168C90 152 108 136 122 114C134 94 154 78 172 72" fill="none" stroke="#f5e6dc" stroke-width="5.2" stroke-linecap="round"/>`
    + `<path d="M72 168C90 152 108 136 122 114C134 94 154 78 172 72" fill="none" stroke="#b8847a" stroke-width="1.2" stroke-linecap="round"/>`;
  const foam = [[142, 136], [160, 120], [124, 158], [154, 152]].map(([x, y]) =>
    s.ball(x, y, 7.2, 6.2, '#fae294', { sw: 0.8 }) + `<circle cx="${x}" cy="${y}" r="2.2" fill="#8b6fa8"/>`).join('');

  // Squeezed red blood cells passing through the narrowed crescentic upper-left lumen.
  const rbcs = [[88, 92, -24], [116, 76, 12], [78, 122, 34]].map(([x, y, rot]) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="13" ry="8.5" fill="${s.dome('#e04c46', { shine: 0.45 })}" stroke="#751d25" stroke-width="0.9"/><ellipse rx="6" ry="3.2" fill="#7a1c24" opacity="0.48"/></g>`).join('');

  return art(240, 240, s,
    `<clipPath id="soft-plq-l"><circle cx="${cx}" cy="${cy}" r="66"/></clipPath>`
    + wall + `<g clip-path="url(#soft-plq-l)">${plaque}${foam}${cap}${rbcs}</g>`);
}

export const SOFT_METABOLIC_PHYS = {
  'vo2-max-curve': vo2MaxCurve,
  'lactate-threshold': lactateThreshold,
  'substrate-crossover': substrateCrossover,
  'energy-systems': energySystems,
  'glycogen-granule': glycogenGranule,
  glycolysis,
  'beta-oxidation': betaOxidation,
  'glut4-translocation': glut4Translocation,
  'ovarian-cycle': ovarianCycle,
  'hormone-cycle-plot': hormoneCyclePlot,
  'taste-bud': tasteBud,
  'arterial-plaque': arterialPlaque,
};
