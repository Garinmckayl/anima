/**
 * kit/icons/soft-physiology.mjs
 * Softly shaded organs, organelles, and human physiology icons (cardiovascular, respiratory, neuro, digestive,
 * endocrine, bioenergetics). Plain paths, clipPaths and gradients only (PowerPoint/Illustrator safe).
 */
import { tube, tree, smooth, spline, studio, lighter, darker, mix, art, form } from './soft.mjs';

const rad = (d) => (d * Math.PI) / 180;
const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;

/** 1. Anatomical heart: ventricles, atria, aortic arch with 3 branches, vena cava, pulmonary trunk, coronary vessels. */
export function heart() {
  const s = studio('hrt');
  // Great vessels behind the heart body: superior & inferior vena cava (blue), aortic arch + 3 branches (red), pulmonary trunk (blue-violet).
  const svc = tube([[84, 18, 25], [84, 52, 26], [86, 86, 28]], 26, '#4d78b5', { edge: 1.2, shade: 0.30, shine: 0.50 });
  const ivc = tube([[86, 170, 22], [86, 198, 22]], 22, '#4d78b5', { edge: 1.2, shade: 0.30, shine: 0.45, cap: false });
  const archBranches = tree([
    [[118, 42, 11], [112, 22, 10], [108, 10, 9.5]],
    [[136, 36, 10], [134, 18, 9], [133, 8, 8.5]],
    [[154, 42, 10], [156, 22, 9], [158, 11, 8.5]],
  ], '#d14c48', { layers: 6, edge: 0.9, cap: false }).all;
  const aorta = tube([[118, 92, 28], [116, 62, 28], [128, 40, 27], [150, 42, 25], [160, 66, 23], [158, 104, 22]], 26, '#d14c48', { edge: 1.2, shade: 0.30, shine: 0.52 });
  const svcMouth = `<ellipse cx="84" cy="18" rx="12.5" ry="4.5" fill="#2c4976" stroke="#85a8d8" stroke-width="1.4"/>`;

  // Main muscular heart silhouette (tilted gracefully toward the left apex at bottom-right of image, anatomical left).
  const bodyPts = [[116, 76], [148, 70], [176, 84], [190, 112], [190, 146], [176, 182], [154, 212], [134, 226], [114, 216], [84, 194], [62, 166], [52, 134], [54, 102], [72, 80], [94, 74]];
  const bodyD = smooth(bodyPts);
  const bodyGrad = s.radial([[0, '#ee8e84'], [0.42, '#cf4e49'], [0.82, '#9f3239'], [1, '#842633']], { cx: 0.36, cy: 0.30, r: 0.78 });
  // Subtle right-atrium bulge & left auricle
  const rAtrium = `<path d="M56 106C54 84 74 72 94 78C104 82 106 104 98 120C84 128 60 124 56 106Z" fill="${s.dome('#c4494a', { shine: 0.38, shade: 0.28 })}" stroke="${darker('#c4494a', 0.5)}" stroke-width="1.2"/>`;
  const lAuricle = `<path d="M148 76C166 72 184 84 186 102C184 114 166 116 154 106C146 98 144 82 148 76Z" fill="${s.dome('#d85c54', { shine: 0.42, shade: 0.24 })}" stroke="${darker('#cf4e49', 0.5)}" stroke-width="1.2"/>`;

  // Pulmonary trunk emerging anteriorly from right ventricle and splitting left/right.
  const pulm = tree([
    [[112, 122, 24], [122, 92, 23], [138, 74, 22], [168, 72, 19], [198, 76, 17]],
    [[138, 74, 20], [114, 68, 17], [90, 68, 15]],
  ], '#5c7fb8', { layers: 7, edge: 1.1, shade: 0.28, shine: 0.48 }).all;
  const pulmMouth = `<ellipse cx="198" cy="76" rx="4.2" ry="8.5" fill="#344e7a" stroke="#90addb" stroke-width="1.3"/>`;

  // Anterior interventricular coronary artery & great cardiac vein with fine diagonal branches.
  const sulcus = `<path d="M116 116C124 144 134 176 142 214" fill="none" stroke="#6f1c28" stroke-width="4.5" stroke-linecap="round" opacity="0.28"/>`;
  const corArt = tree([
    [[120, 108, 4.6], [128, 138, 4.0], [137, 172, 3.2], [142, 204, 2.2]],
    [[128, 138, 3.0], [150, 146, 2.4], [170, 156, 1.7]],
    [[133, 158, 2.8], [156, 168, 2.1], [172, 178, 1.4]],
    [[124, 126, 2.6], [104, 142, 2.0], [88, 156, 1.4]],
  ], '#e5584a', { layers: 4, edge: 0.55 }).all;
  const corVein = tree([
    [[124, 112, 3.4], [133, 142, 3.0], [142, 176, 2.3], [147, 200, 1.6]],
    [[133, 142, 2.2], [152, 152, 1.6]],
  ], '#4e78b8', { layers: 4, edge: 0.45 }).all;

  const spec = `<ellipse cx="100" cy="128" rx="34" ry="48" transform="rotate(-18 100 128)" fill="${s.radial([[0, '#ffffff', 0.24], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;
  const fatGroove = `<path d="M98 110C114 118 134 116 154 106" fill="none" stroke="#f0d79a" stroke-width="5.5" stroke-linecap="round" opacity="0.48"/>`;

  return art(240, 240, s,
    `${ivc}${archBranches}${aorta}${svc}${svcMouth}`
    + `<clipPath id="soft-hrt-b"><path d="${bodyD}"/></clipPath>`
    + `<path d="${bodyD}" fill="${bodyGrad}" stroke="${darker('#cf4e49', 0.52)}" stroke-width="1.5"/>`
    + `<g clip-path="url(#soft-hrt-b)">${spec}${sulcus}${fatGroove}</g>`
    + `${rAtrium}${lAuricle}${pulm}${pulmMouth}${corVein}${corArt}`);
}

/** 2. Anatomical lungs: cartilage-ringed trachea, bronchi, 3-lobed right lung, 2-lobed left lung with cardiac notch. */
export function lungs() {
  const s = studio('lng');
  const lungColor = '#e6948c';
  // Anatomical right lung (viewer's left): superior, middle, inferior lobes.
  const rightD = 'M104 66C92 48 70 50 56 72C36 104 20 152 18 192C18 214 28 224 46 218C68 210 92 204 102 194C110 186 110 162 108 132V82C108 74 106 69 104 66Z';
  // Anatomical left lung (viewer's right): superior & inferior lobes with classic medial cardiac notch.
  const leftD = 'M136 66C148 48 170 50 184 72C204 104 220 152 222 192C222 214 212 224 194 218C176 212 158 206 148 198C138 190 146 174 144 156C142 140 132 132 132 114V82C132 74 134 69 136 66Z';

  const rGrad = s.radial([[0, '#f8c9c0'], [0.45, lungColor], [0.88, '#c26564'], [1, '#a64d52']], { cx: 0.35, cy: 0.3, r: 0.82 });
  const lGrad = s.radial([[0, '#f8c9c0'], [0.45, lungColor], [0.88, '#c26564'], [1, '#a64d52']], { cx: 0.42, cy: 0.3, r: 0.82 });

  // Interlobar fissures (oblique + horizontal on right; oblique on left).
  const fissures = `<path d="M26 164C54 152 84 136 108 124M44 120C68 122 90 124 108 124" fill="none" stroke="${darker(lungColor, 0.46)}" stroke-width="1.35" stroke-linecap="round" opacity="0.62"/>`
    + `<path d="M214 166C188 152 158 136 132 120" fill="none" stroke="${darker(lungColor, 0.46)}" stroke-width="1.35" stroke-linecap="round" opacity="0.62"/>`;

  // Subtle translucent intrapulmonary bronchial tree inside both lungs.
  const bronchi = tree([
    [[120, 82, 14], [96, 102, 11], [72, 114, 7.5], [50, 128, 4.5]],
    [[72, 114, 6.5], [54, 152, 4.2], [44, 184, 3]],
    [[86, 106, 6], [68, 86, 3.8]],
    [[120, 82, 14], [144, 102, 11], [168, 114, 7.5], [190, 128, 4.5]],
    [[168, 114, 6.5], [186, 152, 4.2], [196, 184, 3]],
    [[154, 106, 6], [172, 86, 3.8]],
  ], '#ead9cb', { layers: 5, edge: 0.7, shine: 0.4, shade: 0.22 }).all;

  // Trachea with hyaline cartilage rings.
  const tracheaGrad = s.linear([[0, '#d5c6ba'], [0.28, '#fbf6f0'], [0.65, '#e8ddd2'], [1, '#baa9a0']], [0, 0, 1, 0]);
  const trachea = `<path d="M110 14H130V84C130 92 120 96 120 96C120 96 110 92 110 84Z" fill="${tracheaGrad}" stroke="#8e7d78" stroke-width="1.35"/>`
    + `<ellipse cx="120" cy="14" rx="10" ry="3.6" fill="#7c6866" stroke="#8e7d78" stroke-width="1.2"/>`;
  const rings = [26, 36, 46, 56, 66, 76].map((y) =>
    `<path d="M110 ${y}Q120 ${y + 3.8} 130 ${y}" fill="none" stroke="#9d8b85" stroke-width="1.8" stroke-linecap="round"/>`
    + `<path d="M111 ${y - 1.5}Q120 ${y + 2} 129 ${y - 1.5}" fill="none" stroke="#ffffff" stroke-width="1.1" opacity="0.72"/>`).join('');

  const sheen = `<ellipse cx="64" cy="110" rx="22" ry="44" transform="rotate(14 64 110)" fill="${s.radial([[0, '#ffffff', 0.28], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`
    + `<ellipse cx="176" cy="110" rx="22" ry="44" transform="rotate(-14 176 110)" fill="${s.radial([[0, '#ffffff', 0.24], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;

  return art(240, 236, s,
    `<clipPath id="soft-lng-c"><path d="${rightD}"/><path d="${leftD}"/></clipPath>`
    + `<path d="${rightD}" fill="${rGrad}" stroke="${darker(lungColor, 0.50)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `<path d="${leftD}" fill="${lGrad}" stroke="${darker(lungColor, 0.50)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `<g clip-path="url(#soft-lng-c)" opacity="0.52">${bronchi}</g>`
    + `<g clip-path="url(#soft-lng-c)">${fissures}${sheen}</g>`
    + trachea + rings);
}

/** 3. Lateral human brain: sculpted cerebral gyri & sulci, striated cerebellum, and pons/medulla brainstem. */
export function brain() {
  const s = studio('brn');
  // Brainstem (pons + medulla) descending cleanly from base.
  const stemD = 'M118 148C128 152 138 164 140 178C144 196 146 212 142 222L122 222C122 208 118 194 112 182C102 174 96 164 102 152Z';
  const stem = `<path d="${stemD}" fill="${s.linear([[0, '#f3dfd0'], [0.4, '#e3c4ae'], [1, '#bc9783']], [0, 0, 1, 0])}" stroke="${darker('#d6b29a', 0.48)}" stroke-width="1.35" stroke-linejoin="round"/>`;

  // Cerebellum tucked posteriorly beneath occipital lobe with fine horizontal folia.
  const cblD = 'M132 146C146 138 176 138 194 148C204 156 202 174 188 184C172 194 148 192 136 180C128 170 126 154 132 146Z';
  const cblFolia = [152, 160, 168, 176, 183].map((y) => `<path d="M134 ${y}Q166 ${y - 5} 198 ${y + 2}" fill="none" stroke="#8f545c" stroke-width="1.25" opacity="0.52"/>`).join('');
  const cerebellum = `<clipPath id="soft-brn-cb"><path d="${cblD}"/></clipPath><path d="${cblD}" fill="${s.dome('#d68b86', { shine: 0.36, shade: 0.28 })}" stroke="${darker('#d68b86', 0.5)}" stroke-width="1.35"/><g clip-path="url(#soft-brn-cb)">${cblFolia}</g>`;

  // Cerebrum lateral silhouette (frontal lobe left, temporal lobe bottom-mid, occipital lobe right).
  const cerPts = [[22, 114], [18, 88], [32, 60], [58, 38], [94, 24], [136, 22], [176, 32], [208, 56], [224, 90], [222, 122], [206, 146], [176, 152], [148, 154], [122, 162], [90, 160], [64, 146], [40, 138]];
  const cerD = smooth(cerPts);
  const cerGrad = s.radial([[0, '#fae0d6'], [0.46, '#e8aba2'], [0.85, '#c77c79'], [1, '#ab6266']], { cx: 0.36, cy: 0.28, r: 0.80 });

  // Sculpted sulci & gyri folds (Sylvian fissure, central sulcus, frontal/parietal/temporal convolutions) with soft highlight ridges.
  const sulci = [
    'M62 128C86 118 118 110 156 104C174 100 186 94 194 86', // lateral (Sylvian) fissure
    'M120 26C116 48 112 70 104 94C102 100 98 106 94 112', // central sulcus
    'M36 96C50 86 68 92 78 82C88 72 82 54 96 44', // superior/mid frontal
    'M48 64C64 62 72 50 86 44',
    'M38 122C54 114 64 104 78 108',
    'M142 32C136 52 146 66 134 80C124 90 132 100 144 98', // parietal
    'M166 42C162 60 176 70 166 84',
    'M186 64C198 72 208 86 202 104C196 116 180 116 172 124', // occipital
    'M82 144C104 134 128 136 150 126C166 118 178 126 188 136', // temporal gyri
    'M108 152C122 146 138 148 154 142',
  ];
  const folds = sulci.map((d) =>
    `<path d="${d}" transform="translate(-1.3 -1.4)" fill="none" stroke="#fff4ef" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>`
    + `<path d="${d}" fill="none" stroke="#934c54" stroke-width="2.3" stroke-linecap="round" opacity="0.72"/>`).join('');

  return art(240, 234, s,
    `${stem}${cerebellum}`
    + `<clipPath id="soft-brn-c"><path d="${cerD}"/></clipPath>`
    + `<path d="${cerD}" fill="${cerGrad}" stroke="${darker('#d68b86', 0.52)}" stroke-width="1.5"/>`
    + `<g clip-path="url(#soft-brn-c)">${folds}</g>`);
}

/** 4. Anatomical liver: right and left hepatic lobes, pearly falciform ligament, and emerald gallbladder peeking below. */
export function liver() {
  const s = studio('lvr');
  // Gallbladder peeking cleanly from under the inferior border of the right lobe.
  const gbD = 'M112 142C102 156 96 174 106 186C116 196 134 188 136 172C138 158 130 146 126 136Z';
  const gb = `<path d="${gbD}" fill="${s.dome('#62a86e', { shine: 0.52, shade: 0.28 })}" stroke="${darker('#62a86e', 0.52)}" stroke-width="1.4" stroke-linejoin="round"/>`
    + `<path d="M111 164Q114 152 122 148" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>`;

  // Two-lobed liver silhouette (broad rounded right lobe on viewer's left, tapered triangular left lobe extending right).
  const liverD = 'M16 104C14 58 58 34 114 40C156 44 198 52 222 68C230 74 228 86 218 92C194 106 168 112 146 130C122 150 96 184 58 186C28 186 18 148 16 104Z';
  const lGrad = s.radial([[0, '#cf8575'], [0.42, '#a75549'], [0.82, '#7d3737'], [1, '#682b30']], { cx: 0.34, cy: 0.28, r: 0.80 });
  // Subtle inferior shading & glossy dome specular on the right lobe.
  const spec = `<path d="M32 98C36 66 68 48 106 48C78 58 54 74 44 106Z" fill="#ffffff" opacity="0.22"/>`
    + `<ellipse cx="164" cy="70" rx="30" ry="10" transform="rotate(10 164 70)" fill="${s.radial([[0, '#ffffff', 0.22], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;
  // Pearly falciform ligament dividing the right and left lobes.
  const falc = `<path d="M132 42C128 74 132 106 142 132L134 137C123 110 120 76 124 41Z" fill="${s.linear([[0, '#f9f2e8'], [0.5, '#e8d8ca'], [1, '#c4aea5']], [0, 0, 1, 0])}" stroke="#7f4c4a" stroke-width="0.9"/>`;

  return art(240, 212, s,
    `${gb}`
    + `<clipPath id="soft-lvr-c"><path d="${liverD}"/></clipPath>`
    + `<path d="${liverD}" fill="${lGrad}" stroke="${darker('#a75549', 0.52)}" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<g clip-path="url(#soft-lvr-c)">${spec}${falc}</g>`);
}

/** 5. Lobulated pancreas: acinar head, body and tail with branching main pancreatic duct and scattered islets of Langerhans. */
export function pancreas() {
  const s = studio('pnc');
  const base = '#e4be78';
  // Gently scalloped lobulated pancreas outline (plump C-head on left, tapering tail toward upper-right).
  const bodyPts = [[24, 140], [18, 114], [30, 92], [52, 86], [76, 94], [104, 86], [134, 74], [166, 62], [198, 56], [220, 62], [224, 76], [208, 92], [180, 104], [148, 116], [116, 128], [94, 146], [82, 168], [58, 178], [34, 166]];
  const bodyD = smooth(bodyPts);
  const pGrad = s.radial([[0, '#faebc0'], [0.46, base], [0.85, '#c29248'], [1, '#a87938']], { cx: 0.38, cy: 0.30, r: 0.80 });

  // Soft overlapping acinar lobules sculpting the classic pebbly pancreatic surface.
  const lobules = [
    [46, 110, 16], [70, 114, 15], [52, 138, 17], [74, 148, 15], [56, 162, 13],
    [96, 108, 15], [118, 98, 14], [142, 90, 14], [166, 80, 13], [190, 74, 12], [208, 70, 9],
    [104, 120, 12], [130, 108, 12], [156, 98, 11], [182, 88, 10],
  ].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.dome(base, { shine: 0.42, shade: 0.22 })}" stroke="${darker(base, 0.36)}" stroke-width="0.9" opacity="0.72"/>`).join('');

  // Main pancreatic duct (Wirsung) + short interlobular side branches.
  const duct = tree([
    [[44, 156, 6.2], [58, 136, 5.8], [86, 118, 5.4], [122, 104, 4.6], [162, 88, 3.6], [204, 72, 2.2]],
    [[86, 118, 3.2], [78, 98, 2.0]],
    [[116, 106, 3.0], [112, 88, 1.8]],
    [[142, 96, 2.6], [148, 112, 1.6]],
    [[168, 86, 2.2], [164, 70, 1.5]],
    [[64, 132, 3.0], [44, 122, 1.8]],
  ], '#f7efe0', { layers: 4, edge: 0.65, shade: 0.18, shine: 0.4 }).all;

  // Scattered purple-plum islets of Langerhans.
  const islets = [[64, 106], [108, 122], [136, 86], [174, 90], [194, 68], [52, 162]].map(([x, y]) => s.ball(x, y, 5.2, 4.8, '#8d79c4', { sw: 0.75, shine: 0.5 })).join('');

  return art(240, 210, s,
    `<clipPath id="soft-pnc-c"><path d="${bodyD}"/></clipPath>`
    + `<path d="${bodyD}" fill="${pGrad}" stroke="${darker(base, 0.48)}" stroke-width="1.45"/>`
    + `<g clip-path="url(#soft-pnc-c)">${lobules}${duct}${islets}</g>`
    + `<path d="${bodyD}" fill="none" stroke="${darker(base, 0.48)}" stroke-width="1.45"/>`);
}

/** 6. Layered blood vessel cutaway with flowing biconcave red blood cells. */
export function bloodVessel() {
  const s = studio('blv');
  const R = 56; const k = 0.44; const x0 = 66; const x1 = 224;
  // Outer tunica adventitia + media cylindrical wall.
  const wallD = `M${x0} ${-R}H${x1}A${f1(R * k)} ${R} 0 0 1 ${x1} ${R}H${x0}A${f1(R * k)} ${R} 0 0 1 ${x0} ${-R}Z`;
  const wallGrad = s.linear([[0, '#eb978c'], [0.22, '#f5b8ad'], [0.55, '#c94c48'], [0.88, '#8f2c36'], [1, '#a94249']], [0, 0, 0, 1]);
  // Cut cross-section rings on left mouth: adventitia (pale rose), smooth muscle media (coral), endothelium (pink), deep lumen.
  const mouth = `<ellipse cx="${x0}" cy="0" rx="${f1(R * k)}" ry="${R}" fill="${s.dome('#f2c7bc', { shine: 0.4, shade: 0.18 })}" stroke="#87353d" stroke-width="1.4"/>`
    + `<ellipse cx="${x0}" cy="0" rx="${f1(R * 0.84 * k)}" ry="${f1(R * 0.84)}" fill="${s.dome('#dc7970', { shine: 0.35, shade: 0.22 })}" stroke="#9b4246" stroke-width="0.9"/>`
    + `<ellipse cx="${x0 + 1}" cy="0" rx="${f1(R * 0.66 * k)}" ry="${f1(R * 0.66)}" fill="${s.radial([[0, '#5a1622'], [0.65, '#8a232d'], [1, '#b83c40']], { cx: 0.42, cy: 0.5, r: 0.62 })}" stroke="#6b1d27" stroke-width="1.0"/>`;

  // Flowing biconcave red blood cells (some inside lumen, some emerging into the foreground, plus cut-window preview).
  const rbc = (x, y, rx, ry, rot) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">`
    + `<ellipse rx="${rx}" ry="${ry}" fill="${s.radial([[0, '#f07c72'], [0.5, '#cc3c3a'], [1, '#8c222a']], { cx: 0.36, cy: 0.3, r: 0.78 })}" stroke="#751d25" stroke-width="1.0"/>`
    + `<ellipse rx="${f1(rx * 0.52)}" ry="${f1(ry * 0.44)}" fill="#7f1d26" opacity="0.48"/>`
    + `<path d="M${f1(-rx * 0.65)} ${f1(-ry * 0.2)}Q${f1(-rx * 0.2)} ${f1(-ry * 0.72)} ${f1(rx * 0.4)} ${f1(-ry * 0.5)}" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/>`
    + '</g>';
  // Cutaway window on front wall revealing RBCs flowing down the lumen.
  const winD = `M114 -34H206C216 -20 216 20 206 34H114C122 20 122 -20 114 -34Z`;
  const win = `<path d="${winD}" fill="${s.linear([[0, '#6e1b26'], [0.5, '#992831'], [1, '#631722']], [0, 0, 0, 1])}" stroke="#f2c4b9" stroke-width="2.2"/>`;
  const cells = rbc(142, -8, 16, 10.5, -18) + rbc(178, 12, 16.5, 10.5, 14) + rbc(194, -14, 14, 9, -8) + rbc(66, -12, 15, 10.5, 22) + rbc(54, 14, 15.5, 10.5, -14);

  return art(264, 166, s,
    `<g transform="translate(8 86) rotate(-6)">`
    + `<path d="${wallD}" fill="${wallGrad}" stroke="${darker('#c94c48', 0.52)}" stroke-width="1.45"/>`
    + `${win}${mouth}${cells}`
    + '</g>');
}

/** 7. Cluster of glossy white adipocytes with large golden lipid droplets and flattened peripheral nuclei. */
export function adipocyte() {
  const s = studio('adp');
  const cell = (x, y, r, nucAng) => {
    const outer = `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.dome('#f5dca0', { shine: 0.55, shade: 0.20 })}" stroke="#b08b46" stroke-width="1.4"/>`;
    const drop = `<circle cx="${f1(x - r * 0.04)}" cy="${f1(y - r * 0.04)}" r="${f1(r * 0.84)}" fill="${s.radial([[0, '#fff9db'], [0.42, '#f5d46e'], [0.88, '#dfb040'], [1, '#c8942c']], { cx: 0.34, cy: 0.28, r: 0.78 })}" stroke="#c99b3d" stroke-width="0.9"/>`;
    const hi = `<path d="M${f1(x - r * 0.58)} ${f1(y - r * 0.1)}A${f1(r * 0.56)} ${f1(r * 0.56)} 0 0 1 ${f1(x - r * 0.06)} ${f1(y - r * 0.58)}" fill="none" stroke="#ffffff" stroke-width="${f1(r * 0.14)}" stroke-linecap="round" opacity="0.72"/>`;
    const a = rad(nucAng);
    const nx = x + Math.cos(a) * (r * 0.84); const ny = y + Math.sin(a) * (r * 0.84);
    const nuc = s.ball(nx, ny, r * 0.22, r * 0.10, '#6a5aa8', { rot: nucAng + 90, sw: 0.8, shine: 0.45 });
    return outer + drop + hi + nuc;
  };
  return art(240, 240, s,
    cell(174, 86, 46, -24) + cell(114, 168, 52, 68) + cell(184, 174, 34, 34) + cell(78, 80, 58, 150));
}

/** 8. Cutaway mitochondrion: terracotta outer membrane, folded inner cristae, golden matrix, mtDNA rings. */
export function mitochondrion() {
  const s = studio('mtc');
  const outerD = 'M16 98C16 44 62 24 128 24C194 24 240 44 240 98C240 152 194 172 128 172C62 172 16 152 16 98Z';
  const rimD = 'M25 98C25 52 68 34 128 34C188 34 231 52 231 98C231 144 188 162 128 162C68 162 25 144 25 98Z';
  // Deeply meandering inner membrane cristae enclosing the amber matrix.
  const cristaD = 'M36 98C36 62 66 44 96 44C108 44 108 58 108 78C108 92 118 92 118 78C118 58 118 44 134 44C150 44 150 60 150 82C150 96 160 96 160 82C160 60 160 44 176 46C204 48 220 68 220 98C220 128 202 148 176 150C164 150 164 134 164 114C164 100 154 100 154 114C154 134 154 152 138 152C122 152 122 132 122 110C122 96 112 96 112 110C112 132 112 152 94 152C80 152 80 132 80 116C80 102 70 102 70 116C70 132 70 148 56 144C42 138 36 120 36 98Z';

  const oGrad = s.linear([[0, '#eeab80'], [0.24, '#e08956'], [0.68, '#b95936'], [1, '#923d28']], [0, 0, 0, 1]);
  const imsGrad = s.radial([[0, '#fae5be'], [0.7, '#ebca8e'], [1, '#d3a55f']], { cx: 0.42, cy: 0.36, r: 0.72 });
  const matGrad = s.radial([[0, '#fdeab2'], [0.55, '#f2c86a'], [1, '#d49a3c']], { cx: 0.42, cy: 0.38, r: 0.68 });
  const mtdna = [[60, 82], [188, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#7060ad" stroke-width="2.1" opacity="0.82"/>`).join('');
  const granules = [[86, 70], [142, 118], [196, 118], [176, 72], [58, 118]].map(([x, y]) => s.ball(x, y, 2.8, 2.8, '#c95c48', { sw: 0.4 })).join('');

  return art(256, 196, s,
    `<g transform="rotate(-8 128 98)">`
    + `<path d="${outerD}" fill="${oGrad}" stroke="${darker('#b95936', 0.52)}" stroke-width="1.6"/>`
    + `<path d="M40 50C72 34 140 30 198 44" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.34"/>`
    + `<path d="${rimD}" fill="${imsGrad}" stroke="#a6643a" stroke-width="1.15"/>`
    + `<path d="${cristaD}" fill="${matGrad}" stroke="#b86538" stroke-width="3.2" stroke-linejoin="round"/>`
    + `<path d="${cristaD}" fill="none" stroke="#fbe6be" stroke-width="1.0" stroke-linejoin="round" opacity="0.55"/>`
    + `${mtdna}${granules}`
    + '</g>');
}

/** 9. Damaged mitochondrion: swollen rounded pale outer membrane, sparse fragmented cristae, dilated matrix. */
export function mitochondrionDamaged() {
  const s = studio('mtd');
  // Swollen rounder silhouette compared to healthy mitochondrion.
  const outerD = 'M22 104C22 38 66 18 128 18C190 18 234 38 234 104C234 170 190 190 128 190C66 190 22 170 22 104Z';
  const rimD = 'M33 104C33 48 72 30 128 30C184 30 223 48 223 104C223 160 184 178 128 178C72 178 33 160 33 104Z';
  // Sparse, shortened, blunted cristae showing loss of inner membrane surface area.
  const cristaD = 'M46 104C46 62 78 44 128 44C144 44 144 62 150 62C158 62 156 44 176 46C202 50 212 72 212 104C212 138 196 162 162 164C148 164 148 144 140 144C132 144 132 164 110 164C86 164 88 142 78 142C68 142 66 158 56 146C48 136 46 122 46 104Z';

  const oGrad = s.linear([[0, '#d8c1b0'], [0.28, '#c2a28e'], [0.74, '#9a7a6c'], [1, '#7f625a']], [0, 0, 0, 1]);
  const imsGrad = s.radial([[0, '#f4ede2'], [0.75, '#e2d5c4'], [1, '#cab8a4']], { cx: 0.42, cy: 0.36, r: 0.72 });
  const matGrad = s.radial([[0, '#f7f0dc'], [0.6, '#e6d8b4'], [1, '#ccb992']], { cx: 0.44, cy: 0.40, r: 0.68 });
  // Floating fragmented cristae vesicles & subtle ROS sparks.
  const frags = [[92, 92, 16, 8, -18], [164, 98, 14, 7, 24], [122, 118, 12, 6.5, 8]].map(([x, y, rx, ry, rot]) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#efe2cc" stroke="#a67c68" stroke-width="2.2" opacity="0.82"/>`).join('');
  // Outer membrane rupture/bleb notch at top-right.
  const breach = `<path d="M188 26L196 34L204 28L208 38" fill="none" stroke="#8c4242" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  return art(256, 208, s,
    `<g transform="rotate(-6 128 104)">`
    + `<path d="${outerD}" fill="${oGrad}" stroke="${darker('#9a7a6c', 0.52)}" stroke-width="1.6"/>`
    + `<path d="${rimD}" fill="${imsGrad}" stroke="#9b8174" stroke-width="1.15"/>`
    + `<path d="${cristaD}" fill="${matGrad}" stroke="#a67d68" stroke-width="2.8" stroke-linejoin="round" stroke-dasharray="18 5"/>`
    + `${frags}${breach}`
    + '</g>');
}

/** 10. Cell nucleus cutaway: nuclear envelope with pore complexes, chromatin strands, and prominent nucleolus. */
export function nucleus() {
  const s = studio('nuc');
  const cx = 120; const cy = 120; const R = 98;
  // Main outer spherical nuclear envelope.
  const outer = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${s.radial([[0, '#d2c8ef'], [0.46, '#9586cc'], [0.84, '#6a5aa6'], [1, '#4f4182']], { cx: 0.34, cy: 0.28, r: 0.78 })}" stroke="#483a78" stroke-width="1.6"/>`;
  // Quarter cutaway opening on upper-right exposing pale nucleoplasm, chromatin wisps, and dense spherical nucleolus.
  const cutD = `M${cx} ${cy - R + 6}A${R - 6} ${R - 6} 0 0 1 ${cx + R - 6} ${cy}L${cx + 8} ${cy + 8}Z`;
  const cutBack = `<path d="${cutD}" fill="${s.radial([[0, '#ece8fa'], [0.65, '#cbc2ea'], [1, '#9d90cf']], { cx: 0.62, cy: 0.42, r: 0.66 })}" stroke="#5b4c92" stroke-width="1.5" stroke-linejoin="round"/>`;
  const chromatin = `<path d="M132 52C146 62 138 78 156 80S186 72 194 90M128 76C140 90 128 102 146 106S174 96 186 112M152 44C166 54 162 66 178 68" fill="none" stroke="#6f5fa8" stroke-width="2.2" stroke-linecap="round" opacity="0.62"/>`;
  const nucleolus = s.ball(152, 88, 22, 21, '#584890', { sw: 1.2, shine: 0.48, shade: 0.32 });

  // Ring-like nuclear pore complexes dotting the intact envelope surface.
  const pores = [[72, 64, -28], [46, 108, -72], [58, 158, -118], [102, 188, 168], [156, 182, 134], [190, 146, 106], [92, 114, -40], [116, 150, 152], [68, 128, -80], [94, 80, -18]].map(([x, y, rot]) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="7.5" ry="5.5" fill="#b8aee0" stroke="#4f4082" stroke-width="1.0"/><ellipse rx="3.4" ry="2.4" fill="#3f316d"/></g>`).join('');

  return art(240, 240, s, `${outer}${pores}${cutBack}${chromatin}${nucleolus}`);
}

/** 11. Golgi apparatus: stacked curved cis-to-trans cisternae with bulbous tips and budding vesicles. */
export function golgi() {
  const s = studio('glg');
  const c1 = '#e8ad56'; const c2 = '#de9545';
  const stacks = [
    [[54, 48, 15], [90, 62, 11], [126, 65, 11], [162, 58, 11], [192, 44, 15]],
    [[38, 78, 16], [80, 96, 11.5], [124, 100, 11.5], [168, 92, 11.5], [206, 72, 16]],
    [[30, 112, 17], [76, 132, 12], [124, 136, 12], [172, 128, 12], [212, 108, 17]],
    [[42, 150, 17], [84, 166, 11.5], [126, 170, 11.5], [168, 162, 11.5], [202, 146, 17]],
    [[64, 184, 15], [100, 198, 10.5], [136, 198, 10.5], [176, 184, 15]],
  ];
  const body = stacks.map((pts, i) => tube(pts, 12, i % 2 ? c2 : c1, { layers: 7, shine: 0.56, shade: 0.28, edge: 1.15 })).join('');
  // Incoming cis vesicles at top and secretory trans vesicles budding off bottom & sides.
  const vesicles = [
    [94, 28, 7.5, c1], [138, 34, 6.5, c1], [168, 24, 7.0, c1],
    [22, 142, 8.2, c2], [220, 136, 8.5, c2], [44, 196, 9.0, c2], [106, 220, 9.5, c1], [156, 222, 8.5, c2], [198, 200, 8.0, c1],
  ].map(([x, y, r, col]) => s.ball(x, y, r, r * 0.96, col, { sw: 1.0, shine: 0.62, shade: 0.24 })).join('');

  return art(244, 240, s, `${body}${vesicles}`);
}

/** 12. Heart four-chamber cutaway: RA/RV (deoxygenated blue), LA/LV (oxygenated red), thicker LV wall, septum, valves and great vessels. */
export function heartChambers() {
  const s = studio('hch');
  // Great vessels at top: SVC (blue), aortic arch (red), pulmonary trunk (blue-violet).
  const svc = tube([[76, 16, 22], [76, 52, 22], [78, 84, 22]], 22, '#4e7ab5', { edge: 1.1, shade: 0.28, shine: 0.50 });
  const aorta = tube([[118, 92, 24], [116, 56, 24], [130, 34, 24], [154, 38, 22], [162, 66, 20]], 23, '#d14c48', { edge: 1.1, shade: 0.28, shine: 0.50 });
  const pulm = tree([
    [[108, 108, 20], [114, 78, 19], [134, 62, 18], [166, 60, 16], [192, 64, 14]],
    [[134, 62, 17], [110, 56, 14], [90, 56, 13]],
  ], '#6185bd', { layers: 6, edge: 1.0, shade: 0.26, shine: 0.46 }).all;

  // Outer muscular heart wall (thicker on anatomical left ventricle on viewer's right).
  const wallPts = [[116, 76], [152, 72], [182, 88], [196, 120], [192, 158], [174, 194], [148, 220], [128, 226], [104, 214], [74, 190], [54, 158], [48, 122], [58, 92], [82, 76]];
  const wallD = smooth(wallPts);
  const wallGrad = s.radial([[0, '#eba095'], [0.45, '#d6625a'], [0.85, '#ab3c42'], [1, '#8d2d37']], { cx: 0.36, cy: 0.30, r: 0.80 });

  // Four recessed chambers: viewer's left = Right Atrium & Right Ventricle (blue); viewer's right = Left Atrium & Left Ventricle (red).
  const raD = 'M64 114C62 94 76 84 92 88C104 92 108 106 104 120C96 128 70 128 64 114Z';
  const rvD = 'M66 134C78 130 98 132 108 142C116 158 122 184 124 206C106 198 84 182 72 162C66 150 64 140 66 134Z';
  const laD = 'M136 106C138 90 156 84 170 92C180 100 180 118 168 126C154 130 136 122 136 106Z';
  const lvD = 'M136 140C146 132 164 132 174 142C180 156 174 182 154 202C144 210 138 208 136 196C134 176 132 154 136 140Z';

  const blueCh = s.radial([[0, '#7ba4d8'], [0.55, '#4b78b5'], [1, '#2f5285']], { cx: 0.4, cy: 0.35, r: 0.72 });
  const redCh = s.radial([[0, '#ef877f'], [0.55, '#c94542'], [1, '#8e242c']], { cx: 0.4, cy: 0.35, r: 0.72 });

  // Pale ivory AV valve leaflets (tricuspid left, mitral right).
  const valves = `<path d="M68 127L82 136M104 126L92 136M138 128L149 138M172 128L160 138" fill="none" stroke="#f7ede2" stroke-width="3.2" stroke-linecap="round"/>`
    + `<path d="M68 127L82 136M104 126L92 136M138 128L149 138M172 128L160 138" fill="none" stroke="#8e6c6a" stroke-width="1.0" stroke-linecap="round"/>`;
  // Subtle directional blood-flow chevrons inside chambers.
  const flow = `<path d="M84 106V116M80 112L84 117L88 112M156 104V114M152 110L156 115L160 110" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>`;

  return art(240, 240, s,
    `${aorta}${svc}${pulm}`
    + `<path d="${wallD}" fill="${wallGrad}" stroke="${darker('#c94c48', 0.52)}" stroke-width="1.5"/>`
    + `<path d="${raD}" fill="${blueCh}" stroke="#2f4d7a" stroke-width="1.2"/>`
    + `<path d="${rvD}" fill="${blueCh}" stroke="#2f4d7a" stroke-width="1.2"/>`
    + `<path d="${laD}" fill="${redCh}" stroke="#782028" stroke-width="1.2"/>`
    + `<path d="${lvD}" fill="${redCh}" stroke="#782028" stroke-width="1.2"/>`
    + `${valves}${flow}`);
}

/** 13. Pulmonary alveolus: grape-like cluster of alveolar sacs wrapped in a blue-to-red gas-exchange capillary bed. */
export function alveolus() {
  const s = studio('alv');
  // Terminal bronchiole stalk descending from top into the alveolar duct.
  const stalkGrad = s.linear([[0, '#d8c5bb'], [0.3, '#f7ece5'], [0.68, '#e3c9be'], [1, '#b8948e']], [0, 0, 1, 0]);
  const stalk = `<path d="M104 14H136V64C136 74 128 84 120 84C112 84 104 74 104 64Z" fill="${stalkGrad}" stroke="#956b68" stroke-width="1.35"/>`
    + `<ellipse cx="120" cy="14" rx="16" ry="4.6" fill="#9c6f6d" stroke="#855a58" stroke-width="1.2"/>`
    + [28, 42, 56].map((y) => `<path d="M104 ${y}Q120 ${y + 4.5} 136 ${y}" fill="none" stroke="#b58d84" stroke-width="1.6" opacity="0.7"/>`).join('');

  // Cluster of plump rosy-cream alveolar sacs (back sacs first, foreground sacs on top).
  const sacs = [
    [66, 114, 30], [174, 114, 30], [58, 160, 32], [182, 160, 32], [90, 198, 30], [150, 198, 30],
    [94, 96, 30], [146, 96, 30], [84, 146, 34], [156, 146, 34], [120, 178, 34], [120, 126, 35],
  ];
  const cluster = sacs.map(([x, y, r]) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${s.radial([[0, '#fff2eb'], [0.48, '#f0b6ab'], [0.88, '#d4827a'], [1, '#b86262']], { cx: 0.35, cy: 0.28, r: 0.80 })}" stroke="#9d5256" stroke-width="1.3"/>`).join('');

  // Anastomosing pulmonary capillary net wrapping over the alveoli: deoxygenated blue (left) -> purple-rose (middle) -> oxygenated red (right).
  const capBlue = tree([
    [[22, 68, 11], [48, 86, 9], [68, 114, 6.5], [84, 142, 5.5], [96, 178, 5]],
    [[48, 86, 6.5], [76, 96, 5.5], [108, 110, 5]],
    [[68, 114, 5.5], [52, 156, 5], [76, 188, 4.8]],
  ], '#4e7bb8', { layers: 5, edge: 0.75, shade: 0.25, shine: 0.45 }).all;
  const capMid = tree([
    [[96, 110, 5], [120, 118, 5], [144, 110, 5]],
    [[84, 142, 5], [116, 150, 5], [148, 144, 5]],
    [[96, 178, 4.8], [122, 184, 4.8], [148, 176, 4.8]],
    [[118, 118, 4.5], [120, 150, 4.5], [122, 184, 4.5]],
  ], '#9c5b82', { layers: 4, edge: 0.65, shade: 0.24, shine: 0.4 }).all;
  const capRed = tree([
    [[218, 68, 11], [192, 86, 9], [172, 114, 6.5], [156, 142, 5.5], [146, 178, 5]],
    [[192, 86, 6.5], [164, 96, 5.5], [136, 110, 5]],
    [[172, 114, 5.5], [188, 156, 5], [164, 188, 4.8]],
  ], '#d44c47', { layers: 5, edge: 0.75, shade: 0.25, shine: 0.45 }).all;

  return art(240, 240, s, `${stalk}${cluster}${capMid}${capBlue}${capRed}`);
}

/** 14. Capillary bed: red arteriole branching into an anastomosing capillary network transitioning to a blue venule. */
export function capillaryBed() {
  const s = studio('cpb');
  // Left oxygenated arterial side (crimson) + right deoxygenated venous side (blue) + central exchange plexus (violet-rose).
  const artSide = tree([
    [[12, 108, 22], [44, 108, 19], [72, 90, 12], [104, 60, 8], [126, 48, 7]],
    [[44, 108, 17], [74, 126, 12], [106, 156, 8], [126, 168, 7]],
    [[54, 108, 11], [86, 108, 8.5], [120, 108, 7.5]],
    [[72, 90, 8], [104, 84, 7], [124, 82, 6.5]],
    [[74, 126, 8], [104, 132, 7], [124, 134, 6.5]],
  ], '#d44c47', { layers: 6, edge: 0.9, shade: 0.28, shine: 0.48 }).all;

  const venSide = tree([
    [[248, 108, 24], [216, 108, 20], [188, 90, 12.5], [156, 60, 8], [134, 48, 7]],
    [[216, 108, 18], [186, 126, 12.5], [154, 156, 8], [134, 168, 7]],
    [[206, 108, 11], [174, 108, 8.5], [140, 108, 7.5]],
    [[188, 90, 8], [156, 84, 7], [136, 82, 6.5]],
    [[186, 126, 8], [156, 132, 7], [136, 134, 6.5]],
  ], '#4e7ab5', { layers: 6, edge: 0.9, shade: 0.28, shine: 0.48 }).all;

  // Cross-connecting central capillary anastomoses transitioning cleanly from red to blue.
  const plexus = tree([
    [[116, 52, 7], [130, 48, 7], [144, 52, 7]],
    [[116, 82, 6.5], [130, 82, 6.5], [144, 82, 6.5]],
    [[114, 108, 7], [130, 108, 7], [146, 108, 7]],
    [[116, 134, 6.5], [130, 134, 6.5], [144, 134, 6.5]],
    [[116, 164, 7], [130, 168, 7], [144, 164, 7]],
    [[116, 58, 5.5], [122, 82, 5.5], [118, 108, 5.5], [122, 134, 5.5], [116, 158, 5.5]],
    [[144, 58, 5.5], [138, 82, 5.5], [142, 108, 5.5], [138, 134, 5.5], [144, 158, 5.5]],
  ], '#9c5a82', { layers: 5, edge: 0.75, shade: 0.24, shine: 0.42 }).all;

  // Tiny open vessel mouths at left arteriole & right venule.
  const mouths = `<ellipse cx="12" cy="108" rx="4.5" ry="11" fill="#7c2026" stroke="#f09a90" stroke-width="1.3"/>`
    + `<ellipse cx="248" cy="108" rx="4.8" ry="12" fill="#2b4875" stroke="#8fb3df" stroke-width="1.3"/>`;

  return art(260, 212, s, `${plexus}${artSide}${venSide}${mouths}`);
}

/** 15. Chemical synapse: presynaptic bouton with vesicles & mitochondrion, narrow cleft, postsynaptic dendrite with receptors. */
export function synapse() {
  const s = studio('syn');
  // Presynaptic axon terminal descending from top and flaring into a rounded synaptic bouton.
  const preD = 'M100 10H140V52C140 72 178 86 178 112C178 134 152 142 120 142C88 142 62 134 62 112C62 86 100 72 100 52Z';
  const preGrad = s.radial([[0, '#fae2a2'], [0.46, '#e6b858'], [0.86, '#bf8c34'], [1, '#a07126']], { cx: 0.36, cy: 0.30, r: 0.82 });

  // Postsynaptic dendritic spine cupping cleanly beneath the synaptic cleft.
  const postD = 'M54 168C58 154 84 158 120 158C156 158 182 154 186 168C190 184 170 202 156 210V232H84V210C70 202 50 184 54 168Z';
  const postGrad = s.radial([[0, '#d9cdf2'], [0.48, '#9d8ed1'], [0.86, '#7161a8'], [1, '#58498c']], { cx: 0.38, cy: 0.30, r: 0.80 });

  // Presynaptic mitochondrion & teal synaptic vesicles packed with neurotransmitter.
  const m = `<g transform="translate(120 66) rotate(-14)"><ellipse rx="22" ry="11" fill="${s.dome('#d9794c', { shine: 0.45, shade: 0.25 })}" stroke="#873e24" stroke-width="1.1"/><path d="M-15 0C-15 -5 -8 -5 -8 0C-8 5 -1 5 -1 0C-1 -5 6 -5 6 0C6 5 14 5 14 0" fill="none" stroke="#fae2b4" stroke-width="2" stroke-linecap="round"/></g>`;
  const ves = [[86, 108], [104, 114], [122, 106], [140, 114], [156, 106], [96, 126], [116, 126], [136, 126], [152, 124], [112, 94], [134, 94]].map(([x, y]) =>
    s.ball(x, y, 7.2, 7.2, '#62b59e', { sw: 0.9, shine: 0.62, shade: 0.22 }) + `<circle cx="${x}" cy="${y}" r="2.2" fill="#e6fbf4" opacity="0.7"/>`).join('');

  // Released neurotransmitter molecules crossing the synaptic cleft.
  const nt = [[88, 148], [104, 151], [118, 147], [132, 152], [148, 148], [124, 154], [96, 154]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="2.6" fill="#4aa892" stroke="#286659" stroke-width="0.6"/>`).join('');

  // Ligand-gated ion channel receptors embedded in the postsynaptic density.
  const receptors = [80, 100, 120, 140, 160].map((x) =>
    `<rect x="${x - 5.5}" y="151" width="11" height="16" rx="4" fill="${s.linear([[0, '#a6ded0'], [0.45, '#56ab96'], [1, '#367868']], [0, 0, 1, 0])}" stroke="#295d51" stroke-width="0.95"/>`
    + `<path d="M${x} 153V165" stroke="#eefbf7" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>`).join('');

  return art(240, 240, s,
    `<path d="${preD}" fill="${preGrad}" stroke="${darker('#bf8c34', 0.48)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `${m}${ves}`
    + `<path d="${postD}" fill="${postGrad}" stroke="${darker('#7161a8', 0.50)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `${receptors}${nt}`);
}

/** 17. Action potential waveform: resting potential, threshold, depolarization upstroke, overshoot, repolarization, hyperpolarization. */
export function actionPotential(t = {}) {
  const s = studio('acp');
  const axisCol = t.line ?? '#44515d';
  const dark = Boolean(t.line) && parseInt(t.line.slice(1, 3), 16) > 128;
  const muted = dark ? '#8a99a8' : '#7b8794';
  const card = dark ? '#1f262e' : '#f6f8fa';
  const border = dark ? '#384350' : '#d5dde5';

  // Softly framed oscilloscope-style plot background.
  const panel = `<rect x="10" y="14" width="232" height="186" rx="14" fill="${card}" stroke="${border}" stroke-width="1.4"/>`;
  // Axes + 0 mV reference + dashed threshold (-55 mV) + resting (-70 mV) guide.
  const axes = `<path d="M48 30V178H228" fill="none" stroke="${axisCol}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M48 76H224" fill="none" stroke="${muted}" stroke-width="1.15" opacity="0.48"/>`
    + `<path d="M48 132H224" fill="none" stroke="#d98b44" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.88"/>`;

  // Classic action potential waveform path: rest (150) -> threshold (132) -> peak +30 (42) -> repol -> hyperpol (166) -> rest (150).
  const wavePts = [[52, 150], [80, 150], [92, 146], [102, 132], [112, 86], [120, 44], [126, 42], [134, 74], [146, 128], [158, 162], [170, 166], [188, 155], [208, 150], [222, 150]];
  const smoothWave = poly(spline(wavePts, 2.5));
  const area = `${smoothWave}L222 150L52 150Z`;
  const fillGrad = s.linear([[0, '#e5655b', 0.28], [0.65, '#e5655b', 0.08], [1, '#588ec9', 0.14]], [0, 0, 0, 1]);
  // Softly glowing waveform stroke + highlighted peak & threshold dots.
  const strokeGrad = s.linear([[0, '#5a8ec9'], [0.35, '#d98b44'], [0.55, '#d44d47'], [0.78, '#5a8ec9'], [1, '#5a8ec9']], [0, 0, 1, 0]);
  const curve = `<path d="${area}" fill="${fillGrad}"/><path d="${smoothWave}" fill="none" stroke="${strokeGrad}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dots = s.ball(102, 132, 4.8, 4.8, '#e09444', { sw: 0.9 }) + s.ball(123, 42, 5.4, 5.4, '#d44d47', { sw: 0.9 }) + s.ball(166, 166, 4.8, 4.8, '#5587c4', { sw: 0.9 });
  const labels = `<text x="42" y="81" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" fill="${muted}">0</text>`
    + `<text x="42" y="155" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="${muted}">−70</text>`
    + `<text x="42" y="48" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="${muted}">+30</text>`;

  return art(252, 212, s, `${panel}${axes}${curve}${dots}${labels}`);
}

/** 18. Spinal cord cross-section: oval white matter, butterfly gray matter with dorsal/ventral horns, central canal, dorsal & ventral roots. */
export function spinalCord() {
  const s = studio('spc');
  // Dorsal (top) & ventral (bottom) nerve roots with oval dorsal root ganglia on both sides.
  const roots = tree([
    [[54, 72, 9], [36, 54, 8], [16, 48, 8]],
    [[54, 128, 9], [34, 146, 8], [16, 152, 8]],
    [[206, 72, 9], [224, 54, 8], [244, 48, 8]],
    [[206, 128, 9], [226, 146, 8], [244, 152, 8]],
  ], '#e7c16a', { layers: 5, edge: 0.9, shade: 0.24, shine: 0.48 }).all;
  const drg = s.ball(32, 52, 12, 8.5, '#e7c16a', { rot: 22, sw: 1.1, shine: 0.55 }) + s.ball(228, 52, 12, 8.5, '#e7c16a', { rot: -22, sw: 1.1, shine: 0.55 });

  // Oval ivory-cream white matter with subtle dorsal median sulcus and ventral median fissure.
  const whiteD = 'M130 34C178 34 214 60 214 100C214 140 178 166 134 166C132 150 132 142 130 142C128 142 128 150 126 166C82 166 46 140 46 100C46 60 82 34 130 34Z';
  const whiteGrad = s.radial([[0, '#fdfaf3'], [0.62, '#efe6d8'], [1, '#d3c5b4']], { cx: 0.40, cy: 0.32, r: 0.78 });
  const sulcus = `<path d="M130 34V80" fill="none" stroke="#b3a291" stroke-width="1.6" stroke-linecap="round"/>`;

  // Signature warm-taupe/rose butterfly-shaped gray matter (slender dorsal horns, broader ventral motor horns, gray commissure).
  const grayD = 'M130 88C144 88 150 74 158 58C164 48 176 50 174 62C170 76 166 86 174 96C184 106 186 124 176 136C166 146 150 142 144 128C140 116 138 112 130 112C122 112 120 116 116 128C110 142 94 146 84 136C74 124 76 106 86 96C94 86 90 76 86 62C84 50 96 48 102 58C110 74 116 88 130 88Z';
  const grayGrad = s.radial([[0, '#dcb2a2'], [0.55, '#c28b7c'], [1, '#9d685e']], { cx: 0.42, cy: 0.35, r: 0.72 });
  const canal = `<circle cx="130" cy="100" r="4.2" fill="#f7f1e6" stroke="#7c4f49" stroke-width="1.2"/>`;

  return art(260, 200, s,
    `${roots}${drg}`
    + `<path d="${whiteD}" fill="${whiteGrad}" stroke="#9b8b7c" stroke-width="1.5" stroke-linejoin="round"/>`
    + `${sulcus}<path d="${grayD}" fill="${grayGrad}" stroke="${darker('#c28b7c', 0.48)}" stroke-width="1.35" stroke-linejoin="round"/>${canal}`);
}

/** 18. Intestinal villi: three mucosal villi with columnar enterocytes, capillary loops, and central lymphatic lacteals. */
export function intestinalVilli() {
  const s = studio('inv');
  // Submucosa base strip at the bottom.
  const baseD = 'M14 176H246V214H14Z';
  const base = `<path d="${baseD}" fill="${s.linear([[0, '#f3d0c4'], [0.6, '#dfa89b'], [1, '#c2837a']], [0, 0, 0, 1])}" stroke="#965b58" stroke-width="1.35"/>`;

  // Three finger-like mucosal villi rising from the lamina propria.
  const villus = (cx, h) => {
    const top = 178 - h;
    const w = 31;
    const outerD = `M${cx - w} 180V${top + 28}C${cx - w} ${top - 6} ${cx + w} ${top - 6} ${cx + w} ${top + 28}V180Z`;
    const coreD = `M${cx - w + 10} 180V${top + 30}C${cx - w + 10} ${top + 8} ${cx + w - 10} ${top + 8} ${cx + w - 10} ${top + 30}V180Z`;
    const epi = `<path d="${outerD}" fill="${s.linear([[0, '#fbe1c8'], [0.45, '#ecb994'], [1, '#cf9470']], [0, 0, 1, 0])}" stroke="#9d6b4e" stroke-width="1.35"/>`;
    const core = `<path d="${coreD}" fill="${s.radial([[0, '#fae6de'], [0.8, '#ecc4b8'], [1, '#d6a49a']], { cx: 0.4, cy: 0.35, r: 0.78 })}" stroke="#b87e76" stroke-width="0.9"/>`;
    // Columnar enterocyte divisions & basal nuclei around the villus rim.
    let cells = '';
    for (let y = top + 34; y <= 166; y += 16) {
      cells += `<path d="M${cx - w} ${y}H${cx - w + 10}M${cx + w - 10} ${y}H${cx + w}" stroke="#b57d5e" stroke-width="0.85" opacity="0.65"/>`
        + `<circle cx="${cx - w + 5}" cy="${y - 8}" r="2.1" fill="#6d5ca8"/>`
        + `<circle cx="${cx + w - 5}" cy="${y - 8}" r="2.1" fill="#6d5ca8"/>`;
    }
    // Central green-gold lymphatic lacteal + red-to-blue capillary loop.
    const lacteal = tube([[cx, 184, 7.5], [cx, top + 54, 7], [cx, top + 28, 6.5]], 7, '#9ec97b', { layers: 4, edge: 0.7, shade: 0.22, shine: 0.48 });
    const capArt = tube([[cx - 10, 184, 4.4], [cx - 13, top + 56, 4], [cx - 10, top + 22, 3.6], [cx, top + 16, 3.6]], 4, '#d44c47', { layers: 4, edge: 0.55, cap: false });
    const capVen = tube([[cx, top + 16, 3.6], [cx + 10, top + 22, 3.6], [cx + 13, top + 56, 4], [cx + 10, 184, 4.4]], 4, '#4e7ab5', { layers: 4, edge: 0.55, cap: false });
    return epi + core + cells + capArt + capVen + lacteal;
  };

  // Basal horizontal feeding artery, vein, and lymphatic duct running across the submucosa.
  const subVessels = tube([[18, 188, 7], [242, 188, 7]], 7, '#d44c47', { layers: 4, edge: 0.6, cap: false })
    + tube([[18, 198, 7], [242, 198, 7]], 7, '#4e7ab5', { layers: 4, edge: 0.6, cap: false })
    + tube([[18, 207, 5.5], [242, 207, 5.5]], 5.5, '#9ec97b', { layers: 4, edge: 0.55, cap: false });

  return art(260, 224, s, `${base}${villus(52, 134)}${villus(130, 152)}${villus(208, 134)}${subVessels}`);
}

/** 19. Chloroplast cutaway: double green envelope, stacked thylakoid grana discs, and connecting stroma lamellae. */
export function chloroplast() {
  const s = studio('chl');
  const outerD = 'M14 100C14 44 62 22 128 22C194 22 242 44 242 100C242 156 194 178 128 178C62 178 14 156 14 100Z';
  const innerD = 'M25 100C25 53 68 33 128 33C188 33 231 53 231 100C231 147 188 167 128 167C68 167 25 147 25 100Z';
  const oGrad = s.linear([[0, '#9bd497'], [0.24, '#6cb26c'], [0.72, '#43844a'], [1, '#2f653a']], [0, 0, 0, 1]);
  const stromaGrad = s.radial([[0, '#e2f4d8'], [0.65, '#c0e4b4'], [1, '#94c98b']], { cx: 0.42, cy: 0.36, r: 0.74 });

  // Stroma lamellae bridges linking the grana stacks.
  const lamellae = `<path d="M74 96L124 88L178 96M74 114L128 122L180 112M126 104L184 82" fill="none" stroke="#3f8248" stroke-width="4.5" stroke-linecap="round"/>`
    + `<path d="M74 96L124 88L178 96M74 114L128 122L180 112M126 104L184 82" fill="none" stroke="#8fd08a" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>`;

  // Stacked coin-like thylakoid discs (grana).
  const discGrad = s.linear([[0, '#8dd286'], [0.35, '#59a65a'], [1, '#36753f']], [0, 0, 1, 0]);
  const granum = (cx, baseY, count, rx = 20) => {
    let out = '';
    for (let i = 0; i < count; i += 1) {
      const y = baseY - i * 8.5;
      out += `<path d="M${cx - rx} ${y}V${y + 6.5}A${rx} 6 0 0 0 ${cx + rx} ${y + 6.5}V${y}Z" fill="${discGrad}" stroke="#2b5d34" stroke-width="0.95"/>`
        + `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="6" fill="${s.dome('#6cb86a', { shine: 0.55, shade: 0.22 })}" stroke="#2b5d34" stroke-width="0.95"/>`;
    }
    return out;
  };
  const grana = granum(74, 126, 5, 20) + granum(130, 134, 6, 21) + granum(184, 122, 5, 19);
  const starch = s.ball(100, 62, 11, 6.5, '#f4e6c2', { rot: -12, sw: 0.85, shine: 0.5 });

  return art(256, 200, s,
    `<g transform="rotate(-7 128 100)">`
    + `<path d="${outerD}" fill="${oGrad}" stroke="#285832" stroke-width="1.6"/>`
    + `<path d="M40 48C74 32 142 28 198 42" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.34"/>`
    + `<path d="${innerD}" fill="${stromaGrad}" stroke="#4e9454" stroke-width="1.2"/>`
    + `${starch}${lamellae}${grana}`
    + '</g>');
}

export const SOFT_PHYSIOLOGY = {
  heart,
  lungs,
  brain,
  liver,
  pancreas,
  'blood-vessel': bloodVessel,
  adipocyte,
  mitochondrion,
  'mitochondrion-damaged': mitochondrionDamaged,
  nucleus,
  golgi,
  'heart-chambers': heartChambers,
  alveolus,
  'capillary-bed': capillaryBed,
  synapse,
  'action-potential': actionPotential,
  'spinal-cord': spinalCord,
  'intestinal-villi': intestinalVilli,
  chloroplast,
};
