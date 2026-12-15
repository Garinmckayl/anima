/**
 * kit/icons/soft-physiology-course2.mjs
 * Second batch of softly shaded Human Physiology (BIOL 2420) course-topic icons:
 * GI & hepatic (hepatic lobule, biliary tree, gastric parietal cell, chylomicron lipid absorption),
 * blood, immune & renal (ABO blood types, adaptive immune response, nephron hormone targets),
 * sensory, muscle, cell & reproductive (vestibular balance system, retinal circuit, motor unit
 * recruitment / Henneman size principle, cytoskeleton, lysosome autophagy, spermatogenesis).
 * Plain paths, clipPaths and gradients only.
 */
import { smooth, studio, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

const arrowHead = (x, y, dx, dy, col, sz = 7.2) => {
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len; const uy = dy / len;
  const bx = x - ux * sz; const by = y - uy * sz;
  const wx = -uy * (sz * 0.62); const wy = ux * (sz * 0.62);
  return `<path d="M${f1(x)} ${f1(y)}L${f1(bx + wx)} ${f1(by + wy)}L${f1(bx - wx)} ${f1(by - wy)}Z" fill="${col}"/>`;
};

const txt = (x, y, str, col, size = 10.5, anchor = 'middle', weight = 700) =>
  `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-family="Arial,Helvetica,sans-serif" font-size="${size}" font-weight="${weight}" fill="${col}">${str}</text>`;

/** 1. Hepatic lobule: hexagonal classic liver lobule with central vein, radiating hepatocyte plates, sinusoids & portal triads. */
export function hepaticLobule(t = {}) {
  const s = studio('pc2-hlb');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const cx = 124; const cy = 108; const R = 70;

  // Hexagonal lobule body.
  const verts = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    return [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
  });
  const hexD = `M${verts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}Z`;
  const lobule = `<path d="${hexD}" fill="${s.radial([[0, '#d88878'], [0.65, '#b25648'], [1, '#7e3228']], { cx: 0.36, cy: 0.3, r: 0.85 })}" stroke="#61231b" stroke-width="1.6"/>`;

  // Radiating sinusoid blood channels from portal corners inward to the central vein.
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const x1 = cx + Math.cos(a) * 16; const y1 = cy + Math.sin(a) * 16;
    const x2 = cx + Math.cos(a) * 60; const y2 = cy + Math.sin(a) * 60;
    return `<path d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}" stroke="#e8a49c" stroke-width="2.4" stroke-linecap="round" opacity="0.58"/>`;
  }).join('');

  // Concentric hepatocyte cell rows cue (subtle bead arcs).
  const plates = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6 + Math.PI / 12;
    return [30, 46].map((r) => s.ball(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4.2, 4.2, '#cc6c5e', { sw: 0.6, shine: 0.45 })).join('');
  }).join('');

  // Central vein (deep venous blue ring).
  const centralVein = `<circle cx="${cx}" cy="${cy}" r="13" fill="${s.radial([[0, '#a6ccf2'], [0.6, '#487ec0'], [1, '#294f82']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#1f3e69" stroke-width="1.4"/>`
    + `<circle cx="${cx}" cy="${cy}" r="6.5" fill="${dark ? '#1f3654' : '#d6ebfa'}"/>`;

  // Six portal triads at the hexagon vertices (portal vein = blue, hepatic artery = red, bile duct = green).
  const triads = verts.map(([vx, vy]) => {
    const dx = vx - cx; const dy = vy - cy;
    const ux = dx / R; const uy = dy / R;
    const px = -uy; const py = ux;
    return s.ball(vx + ux * 6, vy + uy * 6, 5.4, 5.4, '#4c84c8', { sw: 0.7 })
      + s.ball(vx + ux * 2 - px * 6, vy + uy * 2 - py * 6, 3.8, 3.8, '#d94c42', { sw: 0.65 })
      + s.ball(vx + ux * 2 + px * 6, vy + uy * 2 + py * 6, 3.8, 3.8, '#54a862', { sw: 0.65 });
  }).join('');

  // Legend / labels.
  const lbls = txt(124, 16, 'Portal triad (PV · HA · BD)', ink, 10)
    + txt(124, 203, 'Central vein ← Sinusoids', ink, 10);

  return art(248, 212, s, `${lobule}${spokes}${plates}${centralVein}${triads}${lbls}`);
}

/** 2. Biliary tree: liver edge, gallbladder, cystic/hepatic/common bile ducts joining pancreatic duct at duodenum. */
export function biliaryTree(t = {}) {
  const s = studio('pc2-bil');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';

  // Soft liver lobe silhouette top-left.
  const liver = `<path d="M22 48C26 22 68 14 114 20C138 24 148 38 142 54C132 72 96 74 64 78C36 82 18 72 22 48Z" fill="${s.radial([[0, '#d88878'], [0.6, '#aa4e40'], [1, '#752c22']], { cx: 0.34, cy: 0.28, r: 0.85 })}" stroke="#5c2018" stroke-width="1.35"/>`;

  // C-shaped duodenum on right.
  const duod = `<path d="M160 88C194 86 218 106 218 136C218 166 194 188 158 188C148 188 146 172 156 170C180 168 196 154 196 136C196 118 180 106 160 106C150 106 150 88 160 88Z" fill="${s.radial([[0, '#fae0c8'], [0.6, '#e2ac84'], [1, '#b87c54']], { cx: 0.4, cy: 0.3, r: 0.85 })}" stroke="#8a5634" stroke-width="1.35"/>`;

  // Golden-amber pancreas tucked inside duodenal C-loop.
  const panc = `<path d="M168 122C150 120 132 130 116 140C106 146 108 158 120 158C138 158 156 156 170 148C178 142 178 124 168 122Z" fill="${s.radial([[0, '#fae49c'], [0.55, '#e2b64e'], [1, '#b48224']], { cx: 0.36, cy: 0.3, r: 0.85 })}" stroke="#8a6016" stroke-width="1.25"/>`;

  // Pear-shaped green gallbladder tucked under liver.
  const gb = `<path d="M52 108C40 120 40 142 54 148C68 154 84 140 84 122C84 108 76 96 76 86C68 92 60 100 52 108Z" fill="${s.radial([[0, '#a6e09e'], [0.55, '#4c9e54'], [1, '#286830']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#1f5226" stroke-width="1.35"/>`;

  // Biliary ducts (R/L hepatic -> common hepatic + cystic -> common bile duct -> ampulla of Vater) + pancreatic duct.
  const ducts = `<path d="M84 44L104 66M120 46L104 66M104 66V102C104 116 122 128 158 134" fill="none" stroke="#489e52" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M76 88C84 82 94 84 104 92" fill="none" stroke="#489e52" stroke-width="4.6" stroke-linecap="round"/>`
    + `<path d="M122 148C136 144 148 138 164 134" fill="none" stroke="#c88624" stroke-width="3.6" stroke-linecap="round"/>`
    + s.ball(165, 134, 4.5, 4.5, '#e2a644', { sw: 0.8 });

  const lbls = txt(56, 46, 'Liver', '#ffffff', 10.5)
    + txt(62, 165, 'Gallbladder', dark ? '#86dc90' : '#266e30', 10)
    + txt(118, 174, 'Pancreas', dark ? '#f2cc6c' : '#966a14', 9.5)
    + txt(208, 86, 'Duodenum', ink, 9.5)
    + txt(146, 76, 'Bile duct', dark ? '#86dc90' : '#266e30', 9.5);

  return art(248, 200, s, `${liver}${duod}${panc}${gb}${ducts}${lbls}`);
}

/** 3. Gastric parietal cell: HCl secretion via apical H+/K+-ATPase, carbonic anhydrase, and basolateral Cl-/HCO3- alkaline tide. */
export function gastricParietalCell(t = {}) {
  const s = studio('pc2-gpc');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const hCol = dark ? '#f28b78' : '#c94534';
  const clCol = dark ? '#7fd49c' : '#28884c';
  const bicarbCol = dark ? '#8ab8f2' : '#3268a8';

  // Left: Gastric lumen (acidic pale gold/coral tint); Right: Bloodstream (pale crimson).
  const lumen = `<rect x="10" y="22" width="52" height="156" rx="8" fill="${dark ? '#382a20' : '#fff3e6'}" stroke="${dark ? '#9c6e46' : '#e4be96'}" stroke-width="1.2"/>`
    + txt(36, 42, 'Stomach', dark ? '#f4bc82' : '#9c581a', 9.5)
    + txt(36, 54, 'lumen', dark ? '#f4bc82' : '#9c581a', 9.5)
    + txt(36, 118, 'HCl', hCol, 13.5);
  const blood = `<rect x="196" y="22" width="54" height="156" rx="8" fill="${dark ? '#3a2024' : '#fdebec'}" stroke="${dark ? '#8e4a50' : '#dfa6aa'}" stroke-width="1.2"/>`
    + txt(223, 42, 'Blood', dark ? '#f09690' : '#9c302c', 10);

  // Center parietal cell body.
  const cell = `<rect x="70" y="26" width="118" height="148" rx="16" fill="${s.radial([[0, '#fce8d4'], [0.65, '#e8bc96'], [1, '#c89268']], { cx: 0.36, cy: 0.28, r: 0.85 })}" stroke="#926038" stroke-width="1.5"/>`;

  // Apical H+/K+-ATPase proton pump (left membrane, x=60..80, y=62..94).
  const pump = `<rect x="58" y="64" width="22" height="32" rx="9" fill="${s.dome('#d85848', { shine: 0.5 })}" stroke="#88281c" stroke-width="1.2"/>`
    + `<path d="M92 75H46" stroke="${hCol}" stroke-width="2.8" stroke-linecap="round"/>`
    + arrowHead(40, 75, -1, 0, hCol, 6.5)
    + txt(42, 66, 'H⁺', hCol, 10)
    + `<path d="M44 87H88" stroke="#9882d6" stroke-width="2.2" stroke-linecap="round"/>`
    + arrowHead(93, 87, 1, 0, '#9882d6', 5.5)
    + txt(44, 98, 'K⁺', dark ? '#b8a4f2' : '#644ca8', 9);

  // Apical Cl- channel (left membrane, y=126..148).
  const clChan = `<rect x="60" y="128" width="18" height="22" rx="7" fill="${s.dome('#4ea86a', { shine: 0.5 })}" stroke="#26683a" stroke-width="1.1"/>`
    + `<path d="M110 139H46" stroke="${clCol}" stroke-width="2.8" stroke-linecap="round"/>`
    + arrowHead(40, 139, -1, 0, clCol, 6.5)
    + txt(44, 154, 'Cl⁻', clCol, 10);

  // Intracellular Carbonic Anhydrase (CA) reaction.
  const ca = `<rect x="108" y="88" width="34" height="17" rx="8.5" fill="${s.dome('#f0c25c', { shine: 0.5 })}" stroke="#9a701e" stroke-width="1"/>`
    + txt(125, 100, 'CA', '#4a3208', 9.5)
    + txt(128, 66, 'CO₂ + H₂O', '#5a381e', 9.5)
    + `<path d="M125 72V84M112 96L94 82M142 98L164 112" stroke="#6e4a2a" stroke-width="1.8" stroke-linecap="round"/>`;

  // Basolateral Cl-/HCO3- exchanger (alkaline tide, right membrane, x=178..198, y=104..144).
  const exch = `<rect x="178" y="106" width="22" height="40" rx="9" fill="${s.dome('#4c94b8', { shine: 0.5 })}" stroke="#265874" stroke-width="1.2"/>`
    + `<path d="M164 116H212" stroke="${bicarbCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(218, 116, 1, 0, bicarbCol, 6.5)
    + txt(223, 106, 'HCO₃⁻', bicarbCol, 9.5)
    + `<path d="M216 138H156" stroke="${clCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(150, 138, -1, 0, clCol, 6.5)
    + txt(223, 152, 'Cl⁻', clCol, 9.5);

  const lbls = txt(128, 16, 'Parietal Cell (HCl Secretion)', ink, 10.5)
    + txt(128, 192, 'H⁺/K⁺-ATPase · Alkaline tide', ink, 9.5);

  return art(260, 200, s, `${lumen}${blood}${cell}${pump}${clChan}${ca}${exch}${lbls}`);
}

/** 4. Intestinal lipid absorption: bile salt micelle -> enterocyte -> chylomicron exocytosis -> lacteal (lymph). */
export function lipidAbsorptionChylomicron(t = {}) {
  const s = studio('pc2-lac');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const lipidCol = dark ? '#f2c458' : '#c68a16';

  // Top zone: Intestinal lumen with golden bile-salt micelle.
  const lumen = `<rect x="14" y="14" width="228" height="48" rx="8" fill="${dark ? '#2d2a20' : '#fdf8e8'}" stroke="${dark ? '#887444' : '#e4d4a2'}" stroke-width="1.1"/>`
    + `<circle cx="72" cy="38" r="15" fill="${s.radial([[0, '#fae496'], [0.6, '#e2ad38'], [1, '#a87616']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#805810" stroke-width="1.2" stroke-dasharray="3.5 2"/>`
    + txt(146, 36, 'Micelle (FA + MG)', ink, 10)
    + txt(146, 50, 'Intestinal lumen', dark ? '#a8b4c4' : '#667486', 9, 'middle', 500);

  // Middle: Columnar enterocyte with microvilli brush border on top.
  const ent = `<path d="M36 74C36 64 44 64 44 74C44 64 52 64 52 74C52 64 60 64 60 74C60 64 68 64 68 74C68 64 76 64 76 74C76 64 84 64 84 74C84 64 92 64 92 74C92 64 100 64 100 74C100 64 108 64 108 74C108 64 116 64 116 74C116 64 124 64 124 74C124 64 132 64 132 74C132 64 140 64 140 74C140 64 148 64 148 74C148 64 156 64 156 74C156 64 164 64 164 74C164 64 172 64 172 74C172 64 180 64 180 74C180 64 188 64 188 74C188 64 196 64 196 74C196 64 204 64 204 74C204 64 212 64 212 74C212 64 220 64 220 74V142H36Z" fill="${s.radial([[0, '#fae4ce'], [0.65, '#e8bc96'], [1, '#c89268']], { cx: 0.35, cy: 0.25, r: 0.85 })}" stroke="#926038" stroke-width="1.35"/>`
    + txt(182, 92, 'Enterocyte', '#5a361a', 9.8);

  // Inside enterocyte: Smooth ER / Golgi packaging lipid droplets into a coated chylomicron sphere.
  const golgi = `<path d="M98 98C110 92 126 92 138 98M96 106C110 100 126 100 140 106" fill="none" stroke="#6c9ec4" stroke-width="3.6" stroke-linecap="round"/>`;
  const chylo = (cx, cy, r = 10) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.radial([[0, '#fff0a8'], [0.6, '#e8b640'], [1, '#b87e18']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#4486b8" stroke-width="2"/>`;

  // Bottom: Green lymphatic lacteal vessel receiving exocytosed chylomicrons.
  const lacteal = `<rect x="20" y="156" width="216" height="32" rx="14" fill="${s.linear([[0, '#9ad8a6'], [1, '#4c9c5e']], [0, 0, 0, 1])}" stroke="#286836" stroke-width="1.4"/>`
    + txt(176, 176, 'Lacteal (lymph)', '#ffffff', 10);

  // Flow arrows: Micelle -> Enterocyte (ER/Golgi) -> Chylomicron -> Lacteal.
  const flow = `<path d="M72 54V92" stroke="${lipidCol}" stroke-width="2.8" stroke-linecap="round"/>`
    + arrowHead(72, 97, 0, 1, lipidCol, 6.5)
    + `<path d="M78 102H92" stroke="${lipidCol}" stroke-width="2.4" stroke-linecap="round"/>`
    + arrowHead(96, 102, 1, 0, lipidCol, 5.5)
    + `<path d="M118 112V156" stroke="${lipidCol}" stroke-width="2.8" stroke-linecap="round"/>`
    + arrowHead(118, 162, 0, 1, lipidCol, 6.5)
    + chylo(118, 128, 9.5)
    + chylo(86, 172, 8.5)
    + chylo(118, 172, 8.5)
    + txt(176, 132, 'Chylomicron', '#5a361a', 9.2);

  return art(256, 198, s, `${lumen}${ent}${golgi}${lacteal}${flow}`);
}

/** 5. ABO blood groups: Type A, B, AB, and O red blood cells with distinct surface antigens and plasma antibody labels. */
export function bloodTypesAbo(t = {}) {
  const s = studio('pc2-abo');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const sub = dark ? '#98aac0' : '#556478';

  const card = (cx, cy, label, anti, antA, antB) => {
    const r = 19;
    let out = `<rect x="${cx - 56}" y="${cy - 40}" width="112" height="80" rx="10" fill="${dark ? '#202834' : '#f6f8fb'}" stroke="${dark ? '#384658' : '#dce3ec'}" stroke-width="1.1"/>`;
    out += `<circle cx="${cx - 18}" cy="${cy - 4}" r="${r}" fill="${s.radial([[0, '#f09086'], [0.55, '#d44842'], [1, '#8c201b']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#6c1814" stroke-width="1.2"/>`;
    out += `<circle cx="${cx - 18}" cy="${cy - 4}" r="7.5" fill="#9a241e" opacity="0.5"/>`;
    // Surface antigens around perimeter (A = teal triangles, B = gold circles).
    const angles = [-135, -75, -15, 45, 105, 165];
    angles.forEach((deg, idx) => {
      const rad = (deg * Math.PI) / 180;
      const sx = cx - 18 + Math.cos(rad) * (r + 1);
      const sy = cy - 4 + Math.sin(rad) * (r + 1);
      const ex = cx - 18 + Math.cos(rad) * (r + 6.5);
      const ey = cy - 4 + Math.sin(rad) * (r + 6.5);
      const showA = antA && (!antB || idx % 2 === 0);
      const showB = antB && (!antA || idx % 2 === 1);
      if (showA) {
        out += `<path d="M${f1(sx)} ${f1(sy)}L${f1(ex)} ${f1(ey)}" stroke="#2d8c7e" stroke-width="1.8"/>`
          + `<polygon points="${f1(ex)},${f1(ey - 3.5)} ${f1(ex + 3.4)},${f1(ey + 2.6)} ${f1(ex - 3.4)},${f1(ey + 2.6)}" fill="#48b8a6" stroke="#1e5e54" stroke-width="0.6"/>`;
      } else if (showB) {
        out += `<path d="M${f1(sx)} ${f1(sy)}L${f1(ex)} ${f1(ey)}" stroke="#b87e1a" stroke-width="1.8"/>`
          + s.ball(ex, ey, 3.3, 3.3, '#f0b844', { sw: 0.6 });
      }
    });
    out += txt(cx + 28, cy - 10, label, ink, 14)
      + txt(cx + 28, cy + 7, anti, sub, 8.8, 'middle', 600)
      + txt(cx + 28, cy + 20, antA && antB ? 'A + B ag' : antA ? 'A antigen' : antB ? 'B antigen' : 'No antigen', dark ? '#8ec4e8' : '#356a96', 8.2, 'middle', 600);
    return out;
  };

  const grid = card(68, 52, 'A', 'Anti-B', true, false)
    + card(188, 52, 'B', 'Anti-A', false, true)
    + card(68, 142, 'AB', 'No Ab', true, true)
    + card(188, 142, 'O', 'Anti-A,B', false, false);

  return art(256, 194, s, grid);
}

/** 6. Adaptive immune response: Helper T cell coordinating Humoral (B cell -> Plasma cell -> Antibodies) & Cell-Mediated (Cytotoxic T cell). */
export function adaptiveImmuneResponse(t = {}) {
  const s = studio('pc2-air');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const arrCol = dark ? '#8eb8e8' : '#3d6ea3';

  // Top center: Helper T cell (CD4+) releasing cytokines.
  const th = `<circle cx="128" cy="36" r="20" fill="${s.radial([[0, '#d8f2eb'], [0.55, '#52ad9a'], [1, '#2a7062']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#1f544a" stroke-width="1.35"/>`
    + `<circle cx="128" cy="36" r="10.5" fill="#2c6e60" opacity="0.45"/>`
    + txt(128, 39.5, 'Tₕ', '#ffffff', 11.5);

  // Branching cytokine arrows left (Humoral) and right (Cell-mediated).
  const branches = `<path d="M110 48L72 78" stroke="${arrCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(68, 82, -38, 30, arrCol, 6.8)
    + `<path d="M146 48L184 78" stroke="${arrCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(188, 82, 38, 30, arrCol, 6.8);

  // Left arm: Humoral immunity (B cell -> Plasma cell -> Y-shaped IgG antibodies).
  const bcell = `<circle cx="58" cy="102" r="18" fill="${s.radial([[0, '#c6e2fa'], [0.55, '#5c94d4'], [1, '#305e96']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#234875" stroke-width="1.35"/>`
    + txt(58, 106, 'B cell', '#ffffff', 9.5)
    + `<path d="M58 122V140" stroke="${arrCol}" stroke-width="2.4" stroke-linecap="round"/>`
    + arrowHead(58, 145, 0, 1, arrCol, 6)
    // Three crisp golden-blue Y-shaped antibodies.
    + [38, 58, 78].map((x) =>
      `<path d="M${x} 168V157M${x} 157L${x - 6} 150M${x} 157L${x + 6} 150" fill="none" stroke="${dark ? '#88c4f4' : '#2e6eb2'}" stroke-width="2.5" stroke-linecap="round"/>`).join('')
    + txt(58, 184, 'Humoral (Ab)', ink, 10);

  // Right arm: Cell-mediated immunity (Cytotoxic T cell lysing infected target cell).
  const tc = `<circle cx="198" cy="102" r="18" fill="${s.radial([[0, '#e4d6f8'], [0.55, '#9274cc'], [1, '#5a3e94']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#442e73" stroke-width="1.35"/>`
    + txt(198, 106, 'T꜀', '#ffffff', 11)
    + `<path d="M198 122V140" stroke="${dark ? '#f08c82' : '#c94438'}" stroke-width="2.4" stroke-linecap="round"/>`
    + arrowHead(198, 145, 0, 1, dark ? '#f08c82' : '#c94438', 6)
    // Lysing infected cell (burst coral silhouette).
    + `<path d="M180 158C184 148 212 148 216 158C218 168 208 172 198 170C188 172 178 168 180 158Z" fill="${s.dome('#e07064', { shine: 0.45 })}" stroke="#943228" stroke-width="1.2" stroke-dasharray="4 2.5"/>`
    + txt(198, 184, 'Cell-mediated', ink, 10);

  return art(256, 198, s, `${th}${branches}${bcell}${tc}${txt(128, 12, 'Helper T cell (CD4⁺)', ink, 9.5, 'middle', 600)}`);
}

/** 7. Nephron hormone targets: simplified nephron showing sites of action for PTH, Aldosterone, ADH, and ANP. */
export function nephronHormoneTargets(t = {}) {
  const s = studio('pc2-nht');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';

  // Bowman's capsule + PCT + Loop of Henle + DCT + Collecting duct.
  const bowman = `<circle cx="44" cy="56" r="16" fill="${s.radial([[0, '#fae4c8'], [0.6, '#e2b27c'], [1, '#b6804a']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#8a5a2c" stroke-width="1.35"/>`
    + `<circle cx="44" cy="56" r="8.5" fill="${s.dome('#d85248', { shine: 0.45 })}" stroke="#8a2620" stroke-width="1"/>`;

  const tubule = `<path d="M58 52C74 44 88 52 94 64C100 76 102 104 102 150C102 170 124 170 124 150V68C124 52 142 46 156 56C166 64 174 68 182 68" fill="none" stroke="#dfa664" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M58 52C74 44 88 52 94 64C100 76 102 104 102 150C102 170 124 170 124 150V68C124 52 142 46 156 56C166 64 174 68 182 68" fill="none" stroke="#fce4bc" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Collecting duct vertical trunk on right.
  const cd = `<path d="M182 40V176" stroke="#c88e52" stroke-width="13" stroke-linecap="round"/>`
    + `<path d="M182 40V176" stroke="#f6dbb0" stroke-width="6.5" stroke-linecap="round"/>`;

  // Hormone target badges with arrows pointing to exact nephron segments.
  const pill = (x, y, w, bg, strk, label) =>
    `<rect x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="${s.dome(bg, { shine: 0.45 })}" stroke="${strk}" stroke-width="1"/>`
    + txt(x + w / 2, y + 12.5, label, '#ffffff', 9.2);

  const badges = pill(14, 14, 46, '#d86658', '#8a2c22', 'ANP')
    + `<path d="M38 32V38" stroke="#d86658" stroke-width="2" stroke-linecap="round"/>`
    + pill(74, 14, 48, '#9676c8', '#563c84', 'PTH')
    + `<path d="M98 32L88 44" stroke="#9676c8" stroke-width="2" stroke-linecap="round"/>`
    + pill(132, 14, 68, '#e29842', '#945a16', 'Aldosterone')
    + `<path d="M162 32L152 47" stroke="#e29842" stroke-width="2" stroke-linecap="round"/>`
    + pill(204, 96, 46, '#4898c8', '#245e84', 'ADH')
    + `<path d="M204 105H193" stroke="#4898c8" stroke-width="2.2" stroke-linecap="round"/>`
    + arrowHead(190, 105, -1, 0, '#4898c8', 5.5);

  const lbls = txt(113, 186, 'Loop of Henle', ink, 9)
    + txt(182, 192, 'CD (AQP2)', dark ? '#82c4ec' : '#246692', 9)
    + txt(42, 86, 'GFR ↑', dark ? '#f2988e' : '#b23a30', 8.8);

  return art(260, 200, s, `${tubule}${cd}${bowman}${badges}${lbls}`);
}

/** 8. Vestibular system: three orthogonal semicircular canals, utricle/saccule vestibule, and vestibular nerve. */
export function vestibularSystem(t = {}) {
  const s = studio('pc2-vst');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';

  // Posterior, Superior, and Lateral semicircular canals (3 orthogonal soft-shaded fluid loops).
  const supCanal = `<path d="M98 92C78 44 102 18 134 24C162 30 166 64 146 92" fill="none" stroke="#6298cc" stroke-width="13" stroke-linecap="round"/>`
    + `<path d="M98 92C78 44 102 18 134 24C162 30 166 64 146 92" fill="none" stroke="#b6dcf8" stroke-width="6.5" stroke-linecap="round"/>`;
  const postCanal = `<path d="M142 88C178 62 210 82 204 114C198 144 166 150 144 128" fill="none" stroke="#52a496" stroke-width="12" stroke-linecap="round"/>`
    + `<path d="M142 88C178 62 210 82 204 114C198 144 166 150 144 128" fill="none" stroke="#a6e8dc" stroke-width="5.8" stroke-linecap="round"/>`;
  const latCanal = `<path d="M106 106C62 96 42 118 58 138C74 156 112 148 132 130" fill="none" stroke="#8e7ac4" stroke-width="11.5" stroke-linecap="round"/>`
    + `<path d="M106 106C62 96 42 118 58 138C74 156 112 148 132 130" fill="none" stroke="#d4c6f5" stroke-width="5.4" stroke-linecap="round"/>`;

  // Central vestibule (utricle + saccule with golden otolith maculae).
  const vest = `<ellipse cx="128" cy="112" rx="30" ry="25" fill="${s.radial([[0, '#fae2b8'], [0.55, '#dfa45c'], [1, '#a66c28']], { cx: 0.35, cy: 0.3, r: 0.82 })}" stroke="#7d4e1a" stroke-width="1.5"/>`
    + s.ball(118, 106, 6.5, 4.5, '#f4d268', { sw: 0.7 })
    + s.ball(136, 120, 5.5, 6.2, '#f4d268', { sw: 0.7 });

  // Vestibular nerve (CN VIII) exiting downward-right.
  const nerve = `<path d="M142 134C154 154 168 168 186 176" fill="none" stroke="#e8b848" stroke-width="9" stroke-linecap="round"/>`
    + `<path d="M142 134C154 154 168 168 186 176" fill="none" stroke="#fae49e" stroke-width="3.6" stroke-linecap="round"/>`;

  const lbls = txt(52, 34, 'Semicircular', ink, 9.8)
    + txt(52, 46, 'canals', ink, 9.8)
    + txt(84, 172, 'Utricle &', ink, 9.5)
    + txt(84, 184, 'Saccule', ink, 9.5)
    + txt(204, 186, 'CN VIII', dark ? '#f2cc68' : '#9c6e12', 10);

  return art(244, 198, s, `${postCanal}${supCanal}${latCanal}${nerve}${vest}${lbls}`);
}

/** 9. Retinal neural circuit: light passing through ganglion -> bipolar -> rod/cone photoreceptors -> RPE. */
export function retinalCircuit(t = {}) {
  const s = studio('pc2-ret');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const lightCol = dark ? '#f4cc58' : '#cc8a12';

  // Rightmost pigmented epithelium (RPE) dark-brown melanin layer.
  const rpe = `<rect x="218" y="24" width="22" height="142" rx="6" fill="${s.linear([[0, '#8a6254'], [1, '#4c322a']], [0, 0, 1, 0])}" stroke="#3a241c" stroke-width="1.2"/>`
    + `<text x="229" y="96" text-anchor="middle" transform="rotate(-90 229 96)" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="#f8e8dc">RPE</text>`;

  // Photoreceptors (2 blue-gray rods + 1 amber cone pointing right into RPE).
  const rods = [48, 140].map((y) =>
    `<rect x="172" y="${y - 6}" width="44" height="12" rx="5" fill="${s.linear([[0, '#8cb8e4'], [1, '#4c7cb0']], [0, 0, 0, 1])}" stroke="#2f5682" stroke-width="1.1"/>`
    + s.ball(162, y, 7.5, 7.5, '#5c8ec4', { sw: 0.9 })).join('');
  const cone = `<polygon points="216,94 174,84 174,104" fill="${s.linear([[0, '#f4c868'], [1, '#cc8a28']], [0, 0, 0, 1])}" stroke="#8c5a14" stroke-width="1.1"/>`
    + s.ball(162, 94, 7.5, 7.5, '#e2a242', { sw: 0.9 });

  // Bipolar cells (middle vertical relay layer, x=114).
  const bipolars = [62, 126].map((y) =>
    `<path d="M90 ${y}H152" stroke="#52a494" stroke-width="2.4" stroke-linecap="round"/>`
    + s.ball(114, y, 8.5, 8.5, '#52a898', { sw: 1 })).join('');
  // Synaptic branches to photoreceptors.
  const syn = `<path d="M148 62L156 48M148 62L156 90M148 126L156 98M148 126L156 140" stroke="#52a494" stroke-width="2" stroke-linecap="round"/>`;

  // Ganglion cell (left layer, x=64, axon exiting to optic nerve).
  const gang = `<path d="M88 62L72 94L88 126" fill="none" stroke="#9274cc" stroke-width="2.4" stroke-linecap="round"/>`
    + `<path d="M56 94H18" stroke="#9274cc" stroke-width="3.2" stroke-linecap="round"/>`
    + arrowHead(14, 94, -1, 0, '#9274cc', 6.5)
    + s.ball(64, 94, 10.5, 10.5, '#967ad4', { sw: 1.1 });

  // Light direction arrow across top (left -> right) vs neural signal (right -> left).
  const lightArr = `<path d="M22 18H198" stroke="${lightCol}" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="6 3"/>`
    + arrowHead(205, 18, 1, 0, lightCol, 6.8)
    + txt(110, 12, 'Light path →', lightCol, 9.5);

  const lbls = txt(64, 178, 'Ganglion', ink, 9)
    + txt(116, 178, 'Bipolar', ink, 9)
    + txt(180, 178, 'Rod / Cone', ink, 9)
    + txt(34, 82, 'Optic N.', dark ? '#b8a2f2' : '#5e42a4', 8.8);

  return art(252, 190, s, `${rpe}${syn}${bipolars}${gang}${rods}${cone}${lightArr}${lbls}`);
}

/** 10. Motor unit recruitment (Henneman size principle): progressive recruitment of Type I -> IIa -> IIx with force. */
export function motorUnitRecruitment(t = {}) {
  const s = studio('pc2-mur');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const axisCol = dark ? '#8ea0b5' : '#4a5a6e';

  // Axes: Y = Force / Intensity, X = Recruitment order (Motor neuron soma size).
  const axes = `<path d="M36 22V156H244" fill="none" stroke="${axisCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + arrowHead(36, 18, 0, -1, axisCol, 6.2)
    + arrowHead(248, 156, 1, 0, axisCol, 6.2);

  // Three rising stepped recruitment bars + proportional motor neuron somas above each.
  const bars = [
    [52, 114, 48, 42, '#c84c44', '#8c241e', 'Type I', 'Slow · Oxidative', 7.5],
    [114, 78, 52, 78, '#e09648', '#985a1a', 'Type IIa', 'Fast · Ox-Glyc', 10.5],
    [180, 38, 54, 118, '#6294cc', '#325a8c', 'Type IIx', 'Fast · Glycolytic', 13.5],
  ].map(([x, y, w, h, c1, strk, title, sub, nr]) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${s.linear([[0, c1], [1, strk]], [0, 0, 0, 1])}" stroke="${strk}" stroke-width="1.25"/>`
    + txt(x + w / 2, y + 18, title, '#ffffff', 10)
    + txt(x + w / 2, y + 31, sub, '#f4f8fc', 7.5, 'middle', 500)
    + s.ball(x + w / 2, y - nr - 6, nr, nr, c1, { sw: 0.9, shine: 0.55 })
  ).join('');

  // Diagonal recruitment ramp arrow.
  const ramp = `<path d="M56 174H228" stroke="${axisCol}" stroke-width="2.2" stroke-linecap="round"/>`
    + arrowHead(234, 174, 1, 0, axisCol, 6)
    + txt(142, 190, 'Size principle (small → large α-MN)', ink, 9.8)
    + `<text x="16" y="92" text-anchor="middle" transform="rotate(-90 16 92)" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="${ink}">Force output</text>`;

  return art(258, 198, s, `${axes}${bars}${ramp}`);
}

/** 11. Cytoskeleton: three structural filament types — actin microfilament (7 nm), intermediate filament (10 nm), and microtubule (25 nm). */
export function cytoskeleton(t = {}) {
  const s = studio('pc2-cyt');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const sub = dark ? '#98aac0' : '#556478';

  // Row 1 (top): Actin microfilament — twisted double-stranded golden-coral bead helix (~7 nm).
  const actin = Array.from({ length: 14 }, (_, i) => {
    const x = 22 + i * 10.5;
    const dy = Math.sin(i * 0.85) * 4.5;
    return s.ball(x, 38 + dy, 4.8, 4.8, '#e87c5c', { sw: 0.65, shine: 0.55 })
      + s.ball(x + 3, 38 - dy, 4.8, 4.8, '#f0a668', { sw: 0.65, shine: 0.55 });
  }).join('')
    + txt(178, 35, 'Actin (7 nm)', ink, 10, 'start')
    + txt(178, 48, 'Motility & shape', sub, 8.6, 'start', 500);

  // Row 2 (middle): Intermediate filament — braided fibrous rope (~10 nm).
  const inter = `<path d="M18 98C36 90 54 106 72 98C90 90 108 106 126 98C144 90 156 102 164 98" fill="none" stroke="#52a494" stroke-width="6.5" stroke-linecap="round"/>`
    + `<path d="M18 98C36 106 54 90 72 98C90 106 108 90 126 98C144 106 156 94 164 98" fill="none" stroke="#8ad8c8" stroke-width="4.2" stroke-linecap="round"/>`
    + txt(178, 95, 'Intermediate', ink, 10, 'start')
    + txt(178, 108, '10 nm · Tension', sub, 8.6, 'start', 500);

  // Row 3 (bottom): Microtubule — hollow cylinder built from alternating α/β-tubulin dimers (~25 nm).
  const mtBody = `<rect x="18" y="142" width="144" height="28" rx="14" fill="${s.linear([[0, '#88b4e4'], [0.45, '#5286c4'], [1, '#2c5488']], [0, 0, 0, 1])}" stroke="#224470" stroke-width="1.35"/>`
    + `<ellipse cx="160" cy="156" rx="5.5" ry="13" fill="${dark ? '#1c2b40' : '#d8eaf8'}" stroke="#224470" stroke-width="1.1"/>`;
  const mtBeads = Array.from({ length: 12 }, (_, i) =>
    [148, 156, 164].map((y, r) => s.ball(26 + i * 11, y, 3.6, 3.6, (i + r) % 2 === 0 ? '#78aae0' : '#a88cd8', { sw: 0.45 })).join('')).join('');
  const mtLbl = txt(178, 153, 'Microtubule', ink, 10, 'start')
    + txt(178, 166, '25 nm · Tracks', sub, 8.6, 'start', 500);

  return art(264, 192, s, `${actin}${inter}${mtBody}${mtBeads}${mtLbl}`);
}

/** 12. Lysosome & autophagy: double-membrane autophagosome engulfing damaged organelle, fusing with acidic lysosome for recycling. */
export function lysosomeAutophagy(t = {}) {
  const s = studio('pc2-lys');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const arrCol = dark ? '#8eb8e8' : '#4a6b8c';

  // Left: Autophagosome (double-membrane vesicle enclosing a damaged mitochondrion).
  const auto = `<circle cx="52" cy="86" r="32" fill="${s.radial([[0, '#e8f4fc'], [0.65, '#a8cce8'], [1, '#6898c4']], { cx: 0.35, cy: 0.3, r: 0.85 })}" stroke="#3a6896" stroke-width="2"/>`
    + `<circle cx="52" cy="86" r="26" fill="none" stroke="#3a6896" stroke-width="1.2" stroke-dasharray="4 2.5"/>`
    + `<ellipse cx="52" cy="86" rx="14" ry="8.5" transform="rotate(-18 52 86)" fill="${s.dome('#d86c58', { shine: 0.45 })}" stroke="#883224" stroke-width="1"/>`
    + `<path d="M42 86Q48 82 52 87T62 84" fill="none" stroke="#fae4d4" stroke-width="1.4" stroke-linecap="round"/>`;

  // Top-center: Acidic Lysosome (pH ~4.5, purple-amber hydrolase enzymes) fusing downward.
  const lyso = `<circle cx="128" cy="38" r="22" fill="${s.radial([[0, '#f6d8f8'], [0.55, '#c478cc'], [1, '#843c8e']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#642a6c" stroke-width="1.4"/>`
    + txt(128, 36, 'pH 4.5', '#ffffff', 9)
    + txt(128, 48, 'Hydrolases', '#fae8fc', 7.5, 'middle', 500);

  // Fusion arrows into Autolysosome (right).
  const arrows = `<path d="M88 86H134" stroke="${arrCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(140, 86, 1, 0, arrCol, 6.5)
    + `<path d="M144 54L162 72" stroke="#b664be" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(166, 76, 18, 18, '#b664be', 6.5);

  // Right: Autolysosome digesting cargo into recycled amino acids / metabolites.
  const fused = `<circle cx="188" cy="104" r="36" fill="${s.radial([[0, '#edd6f5'], [0.58, '#a674c4'], [1, '#683c8a']], { cx: 0.35, cy: 0.3, r: 0.85 })}" stroke="#4e2a6b" stroke-width="1.5"/>`
    + [[-14, -10, '#f0b84c'], [8, -14, '#72c4a8'], [14, 8, '#e87868'], [-10, 14, '#7eb4e8'], [0, 0, '#f4d268']].map(([dx, dy, c]) =>
      s.ball(188 + dx, 104 + dy, 4.8, 4.8, c, { sw: 0.65 })).join('');

  // Recycling exit arrow from autolysosome (curved cleanly left, away from Autolysosome label).
  const rec = `<path d="M170 138C164 162 150 172 130 172" fill="none" stroke="${dark ? '#7fd4c4' : '#2a8578'}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(124, 172, -1, 0, dark ? '#7fd4c4' : '#2a8578', 6.5)
    + txt(70, 176, 'Recycled monomers', dark ? '#7fd4c4' : '#26786c', 9.5);

  const lbls = txt(52, 134, 'Autophagosome', ink, 9.5)
    + txt(128, 12, 'Lysosome', dark ? '#dea4e8' : '#7a3484', 9.5)
    + txt(214, 158, 'Autolysosome', ink, 9.2);

  return art(262, 192, s, `${auto}${lyso}${arrows}${fused}${rec}${lbls}`);
}

/** 13. Spermatogenesis: seminiferous progression from diploid spermatogonium (2n) through meiosis to haploid spermatozoa (n). */
export function spermatogenesis(t = {}) {
  const s = studio('pc2-spm');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const arrCol = dark ? '#8eb8e8' : '#4a6b8c';

  // Stage 1: Spermatogonium (2n) -> Primary spermatocyte (2n).
  const c1 = s.ball(44, 76, 17, 17, '#6898cc', { sw: 1.2, shine: 0.55 })
    + s.ball(44, 76, 8, 8, '#365e94', { sw: 0.6 })
    + txt(44, 110, '2n', ink, 10)
    + txt(44, 124, 'Spermatogonium', ink, 8.2, 'middle', 600);

  // Stage 2: Secondary spermatocytes (n) after Meiosis I.
  const c2 = [52, 100].map((y) => s.ball(112, y, 13, 13, '#58a898', { sw: 1.1, shine: 0.55 }) + s.ball(112, y, 5.8, 5.8, '#2b6e62', { sw: 0.5 })).join('')
    + txt(112, 128, 'Meiosis I (n)', ink, 9);

  // Stage 3: Four round haploid spermatids (n) after Meiosis II.
  const c3 = [38, 64, 90, 116].map((y) => s.ball(168, y, 9, 9, '#9478c8', { sw: 0.9, shine: 0.55 }) + s.ball(168, y, 4, 4, '#543c88', { sw: 0.45 })).join('')
    + txt(168, 140, 'Spermatids', ink, 9);

  // Stage 4: Mature flagellated spermatozoa (n) after spermiogenesis.
  const sperm = [42, 76, 110].map((y) =>
    `<ellipse cx="214" cy="${y}" rx="6.5" ry="4" fill="${s.dome('#5c94d4', { shine: 0.6 })}" stroke="#285082" stroke-width="0.9"/>`
    + `<path d="M220 ${y}Q229 ${y - 6} 238 ${y}T256 ${y}" fill="none" stroke="${dark ? '#9ac4f0' : '#3a6ea8'}" stroke-width="2" stroke-linecap="round"/>`
  ).join('')
    + txt(232, 140, 'Sperm (n)', ink, 9.5);

  // Connecting branching arrows.
  const arrows = `<path d="M64 72L92 58M64 80L92 94" stroke="${arrCol}" stroke-width="2" stroke-linecap="round"/>`
    + arrowHead(95, 57, 30, -14, arrCol, 5.5)
    + arrowHead(95, 95, 30, 14, arrCol, 5.5)
    + `<path d="M128 50L152 40M128 56L152 63M128 96L152 90M128 104L152 114" stroke="${arrCol}" stroke-width="1.8" stroke-linecap="round"/>`
    + `<path d="M182 76H200" stroke="${arrCol}" stroke-width="2.4" stroke-linecap="round"/>`
    + arrowHead(204, 76, 1, 0, arrCol, 5.8);

  const hdr = txt(136, 16, 'Spermatogenesis (2n → n)', ink, 10.5)
    + txt(136, 168, 'Mitosis · Meiosis I & II · Spermiogenesis', dark ? '#98aac0' : '#556478', 9, 'middle', 600);

  return art(272, 180, s, `${arrows}${c1}${c2}${c3}${sperm}${hdr}`);
}

export const SOFT_COURSE_PHYS2 = {
  'hepatic-lobule': hepaticLobule,
  'biliary-tree': biliaryTree,
  'gastric-parietal-cell': gastricParietalCell,
  'lipid-absorption-chylomicron': lipidAbsorptionChylomicron,
  'blood-types-abo': bloodTypesAbo,
  'adaptive-immune-response': adaptiveImmuneResponse,
  'nephron-hormone-targets': nephronHormoneTargets,
  'vestibular-system': vestibularSystem,
  'retinal-circuit': retinalCircuit,
  'motor-unit-recruitment': motorUnitRecruitment,
  'cytoskeleton': cytoskeleton,
  'lysosome-autophagy': lysosomeAutophagy,
  'spermatogenesis': spermatogenesis,
};
