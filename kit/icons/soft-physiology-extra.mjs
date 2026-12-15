/**
 * kit/icons/soft-physiology-extra.mjs
 * Softly shaded Human Physiology icons covering molecular cell biology (transcription, translation, cell cycle),
 * cardiac/microvascular mechanics (Wiggers diagram, Starling capillary forces), renal physiology (JGA,
 * nephron 4-process transport), reproductive biology (fertilization, placenta), special senses (rod & cone
 * photoreceptors, Pacinian mechanoreceptor), and calcium homeostasis. Plain paths, clipPaths and gradients only.
 */
import { tube, tree, smooth, spline, helix, studio, lighter, darker, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

/** 1. DNA transcription: double helix unzipping through a teal RNA polymerase transcribing a golden-coral mRNA strand. */
export function dnaTranscription() {
  const s = studio('dtr');
  // Left & right intact DNA double helices flanking an open central transcription bubble.
  const leftDna = helix([14, 102], [82, 102], ['#5a8cc4', '#8d79c4'], 6.5, { turns: 1.5, amp: 14, parts: 10 });
  const rightDna = helix([166, 102], [234, 102], ['#5a8cc4', '#8d79c4'], 6.5, { turns: 1.5, amp: 14, parts: 10 });

  // Translucent globular teal RNA polymerase enveloping the transcription bubble.
  const pol = `<ellipse cx="124" cy="106" rx="48" ry="38" fill="${s.radial([[0, '#bfe8e0', 0.88], [0.55, '#5caea0', 0.84], [1, '#34756a', 0.90]], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="#295d54" stroke-width="1.45"/>`;
  // Separated DNA template & coding strands inside the bubble.
  const bubble = `<path d="M78 92C98 76 150 76 170 92" fill="none" stroke="#4f82bd" stroke-width="5.2" stroke-linecap="round"/>`
    + `<path d="M78 114C98 130 150 130 170 114" fill="none" stroke="#7d6cb5" stroke-width="5.2" stroke-linecap="round"/>`;
  // Base-pair ticks on the nascent mRNA emerging cleanly downward from the polymerase!
  const mrnaPts = [[138, 122], [116, 126], [96, 140], [74, 158], [46, 168], [22, 166]];
  const mrna = tube(mrnaPts, 6.2, '#e88d54', { layers: 5, edge: 0.85, shade: 0.25, shine: 0.5 });
  const ticks = [[104, 134], [88, 146], [70, 159], [52, 167], [34, 167]].map(([x, y]) =>
    `<path d="M${x} ${y}L${x - 3} ${y + 10}" stroke="#c25e34" stroke-width="2.2" stroke-linecap="round"/>`).join('');

  return art(248, 196, s, `${leftDna}${rightDna}${pol}${bubble}${ticks}${mrna}`);
}

/** 2. Ribosome translation: large & small ribosome subunits clamped on mRNA with tRNA adding amino acids to a polypeptide chain. */
export function ribosomeTranslation() {
  const s = studio('rtr');
  // Horizontal mRNA strand running between the small and large ribosome subunits with codon ticks.
  const mrna = `<path d="M14 146H234" stroke="#e58d52" stroke-width="6.5" stroke-linecap="round"/>`
    + Array.from({ length: 14 }, (_, i) => `<path d="M${26 + i * 15} 146V137" stroke="#c25e34" stroke-width="2.2" stroke-linecap="round"/>`).join('');

  // Large (top) and small (bottom) softly shaded ribosomal subunits.
  const largeSub = `<path d="M62 128C56 76 84 48 124 48C164 48 192 76 186 128C168 136 80 136 62 128Z" fill="${s.radial([[0, '#d8cdf2'], [0.48, '#9585cc'], [0.88, '#6656a3'], [1, '#4c3e82']], { cx: 0.36, cy: 0.28, r: 0.80 })}" stroke="#423473" stroke-width="1.5"/>`;
  const smallSub = `<path d="M74 152C74 180 96 194 124 194C152 194 174 180 174 152Z" fill="${s.radial([[0, '#c6e0f5'], [0.5, '#76a8d6'], [1, '#4876a6']], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="#395d85" stroke-width="1.4"/>`;

  // Docked teal tRNA cloverleaf inside the ribosome reading a codon + growing polypeptide bead chain exiting upward!
  const trna = `<path d="M124 134V96C116 96 112 86 118 82C122 80 124 84 124 88C124 84 126 80 130 82C136 86 132 96 124 96" fill="none" stroke="#52a898" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const chainPts = [[124, 76], [134, 58], [148, 44], [168, 36], [188, 40], [206, 30]];
  const chainLink = `<path d="${poly(chainPts)}" fill="none" stroke="#7c8a98" stroke-width="3.2" stroke-linecap="round"/>`;
  const aas = chainPts.map(([x, y], i) => s.ball(x, y, 8.2, 8.2, ['#ebb948', '#df6b5c', '#58a89a', '#6d92c4', '#e59a4c', '#8d79c4'][i % 6], { sw: 0.9, shine: 0.62 })).join('');

  return art(248, 212, s, `${largeSub}${smallSub}${mrna}${trna}${chainLink}${aas}`);
}

/** 3. Cell cycle (G1 -> S -> G2 -> M): color-coded circular phase wheel with dividing mitotic cell cue. */
export function mitosisCycle(t = {}) {
  const s = studio('mit');
  const dark = isDark(t);
  const cx = 120; const cy = 120; const R = 74;

  const arc = (a1, a2, col) => {
    const r1 = (a1 * Math.PI) / 180; const r2 = (a2 * Math.PI) / 180;
    const x1 = cx + R * Math.cos(r1); const y1 = cy + R * Math.sin(r1);
    const x2 = cx + R * Math.cos(r2); const y2 = cy + R * Math.sin(r2);
    const large = a2 - a1 > 180 ? 1 : 0;
    const tx = -Math.sin(r2); const ty = Math.cos(r2);
    const hx = x2 - tx * 11; const hy = y2 - ty * 11;
    return `<path d="M${f1(x1)} ${f1(y1)}A${R} ${R} 0 ${large} 1 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round"/>`
      + `<path d="M${f1(x2 + tx * 4)} ${f1(y2 + ty * 4)}L${f1(hx - ty * 8.5)} ${f1(hy + tx * 8.5)}L${f1(hx + ty * 8.5)} ${f1(hy - tx * 8.5)}Z" fill="${col}"/>`;
  };
  // G1 (teal), S (blue), G2 (gold), M (coral) clockwise around the wheel.
  const wheel = arc(-80, 34, '#52a898') + arc(50, 146, '#588ec4') + arc(162, 224, '#e5aa46') + arc(240, 268, '#d95850');

  // Central dividing mitotic cell icon (pinched peanut cytoplasm + two separating daughter nuclei).
  const cellD = 'M88 120C88 102 104 96 114 106C118 110 122 110 126 106C136 96 152 102 152 120C152 138 136 144 126 134C122 130 118 130 114 134C104 144 88 138 88 120Z';
  const cell = `<path d="${cellD}" fill="${s.dome('#d8cdf2', { shine: 0.5, shade: 0.22 })}" stroke="#6856a0" stroke-width="1.35"/>`
    + s.ball(103, 120, 9.5, 9.5, '#6856a0', { sw: 0.8 }) + s.ball(137, 120, 9.5, 9.5, '#6856a0', { sw: 0.8 });

  const lbl = (x, y, txt, col) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" fill="${col}">${txt}</text>`;
  const lbls = lbl(206, 86, 'G₁', dark ? '#7fd4c4' : '#2f7f72')
    + lbl(120, 218, 'S', dark ? '#8ab8e6' : '#396b9e')
    + lbl(32, 102, 'G₂', dark ? '#f2c464' : '#b88224')
    + lbl(96, 30, 'M', dark ? '#f08a82' : '#c23f38');

  return art(240, 232, s, `${wheel}${cell}${lbls}`);
}

/** 4. Simplified Wiggers diagram: aortic pressure (dashed), LV pressure (bold crimson), atrial pressure, and aligned ECG trace. */
export function cardiacCycleWiggers(t = {}) {
  const s = studio('wig');
  const dark = isDark(t);
  const axisCol = t.line ?? '#44515d';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';
  const muted = dark ? '#98a6b5' : '#657280';

  const panel = `<rect x="10" y="12" width="236" height="190" rx="14" fill="${card}" stroke="${border}" stroke-width="1.5"/>`;
  const axes = `<path d="M34 24V136H230M34 148V192H230" fill="none" stroke="${axisCol}" stroke-width="1.8" stroke-linecap="round"/>`;
  // Systole highlight column.
  const sys = `<rect x="84" y="26" width="66" height="164" fill="#d64e4a" fill-opacity="0.09"/>`;

  // Bold crimson LV pressure dome (rapid rise -> peak 120 mmHg -> rapid fall -> diastolic baseline).
  const lvPts = [[38, 128], [76, 126], [86, 118], [96, 62], [116, 40], [138, 52], [150, 96], [160, 128], [224, 128]];
  // Dashed coral-amber Aortic pressure (stays ~80-120 mmHg with classic dicrotic notch at valve closure x=148).
  const aoPts = [[38, 72], [86, 82], [98, 60], [118, 42], [140, 56], [148, 68], [156, 60], [190, 70], [224, 78]];
  // Subtle blue Atrial pressure (a, c, v waves near bottom).
  const laPts = [[38, 122], [62, 114], [78, 122], [96, 118], [128, 124], [156, 114], [176, 124], [224, 122]];
  // Aligned miniature P-QRS-T ECG directly beneath the pressure curves!
  const ecgD = 'M38 178H56Q62 170 68 178H78L82 184L87 154L92 188L96 178H126Q136 164 146 178H224';

  const curves = `<path d="${poly(spline(laPts, 2.5))}" fill="none" stroke="#588ec4" stroke-width="2.2" stroke-linecap="round"/>`
    + `<path d="${poly(spline(aoPts, 2.5))}" fill="none" stroke="#e29442" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round"/>`
    + `<path d="${poly(spline(lvPts, 2.5))}" fill="none" stroke="#d44b47" stroke-width="3.6" stroke-linecap="round"/>`
    + `<path d="${ecgD}" fill="none" stroke="#45a18f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;

  const lbls = `<text x="192" y="54" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#cf822e">Aorta</text>`
    + `<text x="116" y="34" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#d44b47">LV</text>`
    + `<text x="224" y="164" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#3a8f7e">ECG</text>`
    + `<text x="28" y="84" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="${muted}">P</text>`;

  return art(256, 212, s, `${panel}${sys}${axes}${curves}${lbls}`);
}

/** 5. Starling capillary forces: outward filtration (hydrostatic Pc) at arterial end vs. inward reabsorption (oncotic pi_c) at venous end. */
export function starlingCapillaryForces(t = {}) {
  const s = studio('stf');
  const dark = isDark(t);
  // Horizontal capillary vessel transitioning smoothly from arterial crimson (left) to venous blue (right).
  const capGrad = s.linear([[0, '#d9534e'], [0.46, '#c2586c'], [0.58, '#8a6496'], [1, '#4c7ab5']], [0, 0, 1, 0]);
  const cap = `<rect x="14" y="86" width="228" height="44" rx="20" fill="${capGrad}" stroke="#5f3b58" stroke-width="1.5"/>`
    + `<path d="M30 96H226" stroke="#ffffff" stroke-width="3.0" stroke-linecap="round" opacity="0.28"/>`;

  // Outward filtration arrows (coral-red) at left arterial end (Pc > pi_c).
  const filt = [58, 86].map((x) =>
    `<path d="M${x} 82V48M${x - 6} 55L${x} 46L${x + 6} 55M${x} 134V168M${x - 6} 161L${x} 170L${x + 6} 161" fill="none" stroke="#d44b47" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  // Inward reabsorption arrows (blue-teal) at right venous end (pi_c > Pc).
  const reab = [170, 198].map((x) =>
    `<path d="M${x} 48V82M${x - 6} 74L${x} 83L${x + 6} 74M${x} 168V134M${x - 6} 142L${x} 133L${x + 6} 142" fill="none" stroke="#4682b8" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  // Central plasma albumin spheres representing colloid osmotic pressure (pi_c).
  const alb = [[116, 108], [138, 104], [128, 118]].map(([x, y]) => s.ball(x, y, 5.2, 5.2, '#f2c85c', { sw: 0.7 })).join('');

  const lbls = `<text x="72" y="34" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${dark ? '#f08a82' : '#c23f38'}">Filtration (Pc)</text>`
    + `<text x="184" y="34" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${dark ? '#8ab8e6' : '#356a9c'}">Reabsorption (πc)</text>`;

  return art(256, 196, s, `${cap}${alb}${filt}${reab}${lbls}`);
}

/** 6. Juxtaglomerular apparatus (JGA): afferent arteriole with renin-secreting JG cells nestled against distal tubule macula densa. */
export function juxtaglomerularApparatus() {
  const s = studio('jga');
  // Lower glomerular capillary tuft hint & Bowman's capsule curve.
  const bowman = `<path d="M36 168C44 134 80 116 120 116C160 116 196 134 204 168C180 206 60 206 36 168Z" fill="${s.radial([[0, '#fdf5e6'], [0.75, '#f2dfc0'], [1, '#d8bc94']], { cx: 0.5, cy: 0.45, r: 0.72 })}" stroke="#9a7d58" stroke-width="1.45"/>`;
  const tuft = tube([[78, 152], [96, 178], [120, 154], [144, 178], [162, 152]], 14, '#e0726a', { layers: 5, edge: 0.9 });

  // Afferent (left, wider) and efferent (right, narrower) arterioles entering the vascular pole.
  const aff = tube([[42, 46, 28], [76, 92, 26], [98, 146, 22]], 26, '#d44c47', { layers: 6, edge: 1.1, cap: false });
  const eff = tube([[198, 46, 20], [164, 92, 19], [142, 146, 17]], 19, '#b85a68', { layers: 6, edge: 1.0, cap: false });

  // Granular renin-secreting juxtaglomerular (JG) cells cuffing the afferent arteriole wall!
  const jgCells = [[68, 78], [78, 96], [88, 114]].map(([x, y]) =>
    s.ball(x + 12, y - 6, 9.5, 8.5, '#9d88cf', { sw: 1.0, shine: 0.48 })
    + `<circle cx="${x + 10}" cy="${y - 7}" r="1.8" fill="#463478"/><circle cx="${x + 14}" cy="${y - 4}" r="1.8" fill="#463478"/>`).join('');

  // Cross-section of distal convoluted tubule (DCT) nestled right between the two arterioles, with tall columnar macula densa cells!
  const dctOuter = `<circle cx="122" cy="64" r="34" fill="${s.dome('#7ab8a8', { shine: 0.45, shade: 0.24 })}" stroke="#397568" stroke-width="1.4"/>`
    + `<circle cx="122" cy="60" r="17" fill="#eef7f5" stroke="#4d8a7c" stroke-width="1.1"/>`;
  // Tall densely packed macula densa chemoreceptor cells on the lower pole facing the JG cells.
  const md = [104, 113, 122, 131, 140].map((x) =>
    `<rect x="${x - 4}" y="76" width="8" height="19" rx="3" fill="${s.dome('#52a190', { shine: 0.45 })}" stroke="#2a6357" stroke-width="0.85"/>`
    + `<circle cx="${x}" cy="86" r="2.2" fill="#4d3d85"/>`).join('');

  return art(240, 212, s, `${bowman}${tuft}${aff}${eff}${jgCells}${dctOuter}${md}`);
}

/** 7. Renal nephron 4-process transport: Filtration (blue), Reabsorption (teal), Secretion (coral), and Excretion (gold). */
export function nephronTransport(t = {}) {
  const s = studio('ntp');
  const dark = isDark(t);
  // Top crimson peritubular capillary running parallel to the lower warm-gold renal tubule.
  const cap = tube([[24, 52, 16], [124, 52, 16], [228, 52, 16]], 16, '#d4524c', { layers: 6, edge: 1.0, cap: false });
  const tub = tube([[62, 136, 20], [148, 136, 20], [226, 136, 20]], 20, '#e5bd6c', { layers: 6, edge: 1.1, cap: false });
  const bowman = s.ball(52, 136, 24, 24, '#f0d8a8', { sw: 1.4, shine: 0.48 }) + `<circle cx="52" cy="136" r="14" fill="#d9645c" stroke="#8c2c32" stroke-width="1.1"/>`;

  // Four color-coded physiological process arrows!
  const arr = (x1, y1, x2, y2, col) => {
    const dx = x2 - x1; const dy = y2 - y1; const l = Math.hypot(dx, dy) || 1;
    const ux = dx / l; const uy = dy / l;
    const hx = x2 - ux * 10; const hy = y2 - uy * 10;
    return `<path d="M${x1} ${y1}L${f1(x2 - ux * 4)} ${f1(y2 - uy * 4)}" stroke="${col}" stroke-width="4.2" stroke-linecap="round"/>`
      + `<path d="M${x2} ${y2}L${f1(hx - uy * 6.5)} ${f1(hy + ux * 6.5)}L${f1(hx + uy * 6.5)} ${f1(hy - ux * 6.5)}Z" fill="${col}"/>`;
  };
  const arrows = arr(52, 66, 52, 108, '#4e82bd') // 1. Filtration (down into Bowman's)
    + arr(116, 120, 116, 68, '#46a18f') // 2. Reabsorption (up into blood)
    + arr(172, 68, 172, 120, '#df6852') // 3. Secretion (down into tubule)
    + arr(202, 136, 244, 136, '#d9a032'); // 4. Excretion (out right)

  const lbl = (x, y, txt, col) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="${col}">${txt}</text>`;
  const lbls = lbl(52, 182, 'Filtration', dark ? '#8ab8e6' : '#356a9c')
    + lbl(116, 182, 'Reabsorb', dark ? '#7fd4c4' : '#2f7f72')
    + lbl(172, 182, 'Secrete', dark ? '#f08e82' : '#c24438')
    + lbl(228, 168, 'Excrete', dark ? '#f2c464' : '#a8761c');

  return art(256, 200, s, `${cap}${tub}${bowman}${arrows}${lbls}`);
}

/** 8. Fertilization: glowing golden oocyte with zona pellucida & corona radiata penetrated by a swimming spermatozoon. */
export function fertilization() {
  const s = studio('frt');
  const cx = 136; const cy = 120;
  // Ring of softly shaded outer corona radiata follicular cells.
  const corona = Array.from({ length: 14 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 14;
    if (a > 2.65 && a < 3.55) return ''; // entry cleft on left for penetrating sperm
    return s.ball(cx + Math.cos(a) * 86, cy + Math.sin(a) * 86, 14, 12, '#f2d49a', { rot: (a * 180) / Math.PI, sw: 0.95, shine: 0.5 });
  }).join('');

  // Translucent sky-gold zona pellucida ring + luminous oocyte cytoplasm & pronucleus.
  const zona = `<circle cx="${cx}" cy="${cy}" r="76" fill="${s.radial([[0, '#fff7dc'], [0.82, '#fae2a6'], [1, '#e0b868']], { cx: 0.42, cy: 0.36, r: 0.72 })}" stroke="#b88c3e" stroke-width="2.0"/>`;
  const oocyte = `<circle cx="${cx}" cy="${cy}" r="62" fill="${s.radial([[0, '#fff5e6'], [0.55, '#f6caa6'], [1, '#dc9474']], { cx: 0.38, cy: 0.32, r: 0.78 })}" stroke="#b86c52" stroke-width="1.3"/>`
    + s.ball(cx + 8, cy - 4, 22, 20, '#8d79c4', { sw: 1.15, shine: 0.5 });

  // Swimming spermatozoon penetrating the zona pellucida from the left!
  const tail = `<path d="M12 132C24 114 34 140 46 122C54 110 60 120 66 120" fill="none" stroke="#4e7bb5" stroke-width="3.2" stroke-linecap="round"/>`;
  const mid = `<path d="M64 120H76" stroke="#e5a644" stroke-width="5.2" stroke-linecap="round"/>`;
  const head = `<ellipse cx="84" cy="120" rx="13" ry="7.8" fill="${s.dome('#5c8ec4', { shine: 0.55 })}" stroke="#31547c" stroke-width="1.2"/>`
    + `<path d="M88 113.5C94 115 97 117.5 97 120C97 122.5 94 125 88 126.5Z" fill="#a6d8f2" opacity="0.85"/>`;

  return art(244, 240, s, `${corona}${zona}${oocyte}${tail}${mid}${head}`);
}

/** 9. Maternal-fetal placental exchange: crimson maternal intervillous blood lake bathing branching fetal chorionic villi. */
export function placentaExchange() {
  const s = studio('plc');
  // Lower rosy maternal endometrium/decidua + central crimson intervillous maternal blood lake + upper pale chorionic plate.
  const lake = `<rect x="14" y="54" width="212" height="122" rx="14" fill="${s.radial([[0, '#d95a54'], [0.7, '#b53a3e'], [1, '#8c2630']], { cx: 0.5, cy: 0.45, r: 0.75 })}" stroke="#75202a" stroke-width="1.4"/>`;
  const decidua = `<path d="M14 166H226V214H14Z" fill="${s.linear([[0, '#f2c4b8'], [0.6, '#d98e84'], [1, '#b86866']], [0, 0, 0, 1])}" stroke="#8c484b" stroke-width="1.35"/>`;
  const chorion = `<path d="M14 26H226V60H14Z" fill="${s.linear([[0, '#f7e6dc'], [0.6, '#e2c2b8'], [1, '#c49b94']], [0, 0, 0, 1])}" stroke="#946866" stroke-width="1.35"/>`;

  // Maternal spiral artery & vein opening into the intervillous blood space from bottom decidua.
  const matVessels = tube([[66, 214, 11], [66, 174, 10]], 10, '#e04e48', { layers: 5, edge: 0.8, cap: false })
    + tube([[174, 214, 11], [174, 174, 10]], 10, '#4e7ab5', { layers: 5, edge: 0.8, cap: false });

  // Branching fetal chorionic villus tree descending from the chorionic plate into the maternal blood pool!
  const villi = tree([
    [[120, 52, 22], [120, 96, 16], [120, 142, 11]],
    [[120, 78, 14], [86, 102, 12], [62, 126, 10]],
    [[120, 78, 14], [154, 102, 12], [178, 126, 10]],
    [[86, 102, 10], [82, 138, 9]],
    [[154, 102, 10], [158, 138, 9]],
  ], '#f2c7bc', { layers: 6, edge: 1.0, shade: 0.24, shine: 0.48 }).all;
  // Fetal umbilical artery/vein capillaries running inside the chorionic villus branches.
  const fetalCap = `<path d="M116 38V134M116 82L66 124M116 82L174 124" fill="none" stroke="#4e7ab5" stroke-width="3.2" stroke-linecap="round"/>`
    + `<path d="M124 38V134M124 84L84 134M124 84L158 134" fill="none" stroke="#e04e48" stroke-width="3.2" stroke-linecap="round"/>`;

  return art(240, 228, s, `${lake}${decidua}${chorion}${matVessels}${villi}${fetalCap}`);
}

/** 10. Retinal photoreceptors: rod (cylindrical stacked discs) and cone (tapered outer segment) side-by-side with mitochondria & nuclei. */
export function photoreceptors() {
  const s = studio('phr');
  // Left: ROD photoreceptor (blue-slate cylindrical outer segment packed with horizontal rhodopsin discs).
  const rodOut = `<rect x="52" y="16" width="38" height="86" rx="14" fill="${s.linear([[0, '#b6d2ec'], [0.45, '#6898c8'], [1, '#3e6896']], [0, 0, 1, 0])}" stroke="#2f5278" stroke-width="1.35"/>`
    + [30, 42, 54, 66, 78, 90].map((y) => `<path d="M57 ${y}H85" stroke="#eef6fc" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>`).join('');
  const rodBody = `<path d="M62 102H80V140C84 148 86 160 80 170V196L92 214H50L62 196V170C56 160 58 148 62 140Z" fill="${s.linear([[0, '#d8e8f8'], [0.5, '#96bce0'], [1, '#6890ba']], [0, 0, 1, 0])}" stroke="#3e6288" stroke-width="1.3" stroke-linejoin="round"/>`
    + s.ball(71, 156, 12, 13, '#63529c', { sw: 0.9, shine: 0.48 })
    + `<ellipse cx="71" cy="120" rx="5.5" ry="10" fill="#d97b4e" stroke="#8c4224" stroke-width="0.8"/>`;

  // Right: CONE photoreceptor (tapered coral-amber conical outer segment with photopsin folds).
  const coneOut = `<path d="M170 18L192 98C192 104 148 104 148 98Z" fill="${s.linear([[0, '#fae0b2'], [0.45, '#e89658'], [1, '#c26434']], [0, 0, 1, 0])}" stroke="#8c4420" stroke-width="1.35" stroke-linejoin="round"/>`
    + [[48, 8], [60, 12], [72, 15], [84, 18]].map(([y, hw]) => `<path d="M${170 - hw} ${y}H${170 + hw}" stroke="#fff5e0" stroke-width="2.4" stroke-linecap="round" opacity="0.72"/>`).join('');
  const coneBody = `<path d="M156 102H184V140C188 150 188 162 182 172V196L198 214H142L158 196V172C152 162 152 150 156 140Z" fill="${s.linear([[0, '#fce6d4'], [0.5, '#ebb08a'], [1, '#cc8460']], [0, 0, 1, 0])}" stroke="#94563a" stroke-width="1.3" stroke-linejoin="round"/>`
    + s.ball(170, 156, 13, 13.5, '#63529c', { sw: 0.9, shine: 0.48 })
    + `<ellipse cx="164" cy="120" rx="5" ry="9" fill="#d97b4e" stroke="#8c4224" stroke-width="0.8"/><ellipse cx="176" cy="120" rx="5" ry="9" fill="#d97b4e" stroke="#8c4224" stroke-width="0.8"/>`;

  return art(240, 230, s, `${rodBody}${rodOut}${coneBody}${coneOut}`);
}

/** 11. Pacinian corpuscle (cutaneous mechanoreceptor): onion-like concentric lamellar capsule around a central sensory nerve ending. */
export function pacinianCorpuscle() {
  const s = studio('pacn');
  // Ascending myelinated golden sensory axon entering the base of the lamellar capsule.
  const axon = tube([[120, 224, 14], [120, 184, 12], [120, 118, 9]], 12, '#e6b84c', { layers: 6, edge: 1.0, cap: false });
  const myelin = `<rect x="108" y="188" width="24" height="24" rx="8" fill="${s.linear([[0, '#eef5fb'], [0.4, '#d2e2f0'], [1, '#9ab2c8']], [0, 0, 1, 0])}" stroke="#688096" stroke-width="1.2"/>`;

  // Concentric fluid-filled lamellar onion rings surrounding the central unmyelinated neurite!
  const rings = [
    [76, 92, '#f5d4c8', '#a66260', 1.5],
    [62, 76, '#fae4dc', '#bd7d78', 1.2],
    [48, 60, '#f4cfc4', '#bd7d78', 1.2],
    [35, 45, '#fcebe4', '#c48982', 1.15],
    [22, 31, '#f4d5ca', '#b87672', 1.1],
  ].map(([rx, ry, fill, st, sw]) =>
    `<ellipse cx="120" cy="108" rx="${rx}" ry="${ry}" fill="${s.radial([[0, lighter(fill, 0.25)], [0.65, fill], [1, darker(fill, 0.14)]], { cx: 0.36, cy: 0.30, r: 0.80 })}" stroke="${st}" stroke-width="${sw}"/>`).join('');

  // Central golden sensory nerve terminal inside the innermost lamella + subtle pressure indentation wave at top.
  const coreNerve = tube([[120, 178, 8], [120, 120, 8], [120, 86, 10]], 8.5, '#e8bc52', { layers: 5, edge: 0.9 });
  const press = `<path d="M98 8Q120 18 142 8" fill="none" stroke="#5a8ec4" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>`;

  return art(240, 236, s, `${axon}${myelin}${rings}${coreNerve}${press}`);
}

/** 12. Calcium homeostasis: blood [Ca2+] central hub regulated by Bone, Kidney, and Intestine via PTH and Calcitonin. */
export function calciumHomeostasis(t = {}) {
  const s = studio('cah');
  const dark = isDark(t);
  const lineCol = dark ? '#8ea0b2' : '#5f7082';
  const cx = 120; const cy = 126;

  // Radial bi-directional exchange spokes connecting blood [Ca2+] to Bone (top), Kidney (bottom-right), and Intestine (bottom-left).
  const spokes = `<path d="M120 72V96M156 146L176 160M84 146L64 160" stroke="${lineCol}" stroke-width="3.8" stroke-linecap="round"/>`;
  // Central crimson blood Ca2+ hub.
  const hub = s.ball(cx, cy, 32, 28, '#cf524c', { sw: 1.45, shine: 0.5, shade: 0.28 })
    + `<text x="${cx}" y="${cy + 1}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="700" fill="#ffffff">Ca²⁺</text>`
    + `<text x="${cx}" y="${cy + 15}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="#ffffff" opacity="0.9">Blood</text>`;

  // Three softly shaded effector organ badges: Bone (ivory-gold, top), Kidney (coral-rose, bottom-right), Intestine (peach-teal, bottom-left).
  const node = (x, y, col, txt, tc = '#ffffff') =>
    s.ball(x, y, 31, 22, col, { sw: 1.3, shine: 0.5, shade: 0.24 })
    + `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${tc}">${txt}</text>`;

  // PTH (raises Ca2+, coral) & Calcitonin (lowers Ca2+, teal) regulatory hormone badges flanking top!
  const pth = s.ball(44, 52, 27, 15, '#df7452', { sw: 1.1, shine: 0.5 })
    + `<text x="44" y="56" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">PTH ↑</text>`;
  const calc = s.ball(196, 52, 32, 15, '#4ca394', { sw: 1.1, shine: 0.5 })
    + `<text x="196" y="56" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#ffffff">Calcit. ↓</text>`;

  return art(240, 222, s,
    `${spokes}${hub}`
    + node(120, 44, '#dfd0b4', 'Bone', '#564738')
    + node(50, 178, '#e29e74', 'Intestine')
    + node(190, 178, '#c9686e', 'Kidney')
    + pth + calc);
}

export const SOFT_EXTRA = {
  'dna-transcription': dnaTranscription,
  'ribosome-translation': ribosomeTranslation,
  'mitosis-cycle': mitosisCycle,
  'cardiac-cycle-wiggers': cardiacCycleWiggers,
  'starling-capillary-forces': starlingCapillaryForces,
  'juxtaglomerular-apparatus': juxtaglomerularApparatus,
  'nephron-transport': nephronTransport,
  fertilization,
  'placenta-exchange': placentaExchange,
  photoreceptors,
  'pacinian-corpuscle': pacinianCorpuscle,
  'calcium-homeostasis': calciumHomeostasis,
};
