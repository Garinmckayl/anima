/**
 * kit/icons/soft-physiology-course.mjs
 * Softly shaded Human Physiology (BIOL 2420) course-topic icons covering membrane transport
 * (tonicity/osmosis, resting membrane potential, secondary active transport, epithelial cell junctions),
 * muscle mechanics (cross-bridge cycle, length-tension curve), neurophysiology (saltatory conduction,
 * synaptic summation, brain functional lobes), endocrinology (HPA axis, glucose homeostasis, steroid vs.
 * peptide hormones), cardiovascular/respiratory (venous valve muscle pump, blood-air respiratory membrane,
 * RBC CO2 transport & chloride shift), and immunity (leukocyte extravasation / diapedesis).
 * Plain paths, clipPaths and gradients only.
 */
import { tube, smooth, studio, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

const arrowHead = (x, y, dx, dy, col, sz = 7.5) => {
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len; const uy = dy / len;
  const bx = x - ux * sz; const by = y - uy * sz;
  const wx = -uy * (sz * 0.62); const wy = ux * (sz * 0.62);
  return `<path d="M${f1(x)} ${f1(y)}L${f1(bx + wx)} ${f1(by + wy)}L${f1(bx - wx)} ${f1(by - wy)}Z" fill="${col}"/>`;
};

const txt = (x, y, str, col, size = 11, anchor = 'middle', weight = 700) =>
  `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-family="Arial,Helvetica,sans-serif" font-size="${size}" font-weight="${weight}" fill="${col}">${str}</text>`;

const bilayerStrip = (s, x1, x2, yTop, yBot, count, skip = () => false) => {
  const step = (x2 - x1) / Math.max(1, count - 1);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = x1 + i * step;
    if (skip(x)) continue;
    const mid = (yTop + yBot) / 2;
    out += `<path d="M${f1(x - 1.8)} ${f1(yTop + 4)}Q${f1(x - 3)} ${f1((yTop + mid) / 2)} ${f1(x - 1.6)} ${f1(mid - 1.5)}M${f1(x + 1.8)} ${f1(yTop + 4)}Q${f1(x + 3)} ${f1((yTop + mid) / 2)} ${f1(x + 1.6)} ${f1(mid - 1.5)}" fill="none" stroke="#c89e5a" stroke-width="1.2" stroke-linecap="round"/>`;
    out += `<path d="M${f1(x - 1.8)} ${f1(yBot - 4)}Q${f1(x - 3)} ${f1((yBot + mid) / 2)} ${f1(x - 1.6)} ${f1(mid + 1.5)}M${f1(x + 1.8)} ${f1(yBot - 4)}Q${f1(x + 3)} ${f1((yBot + mid) / 2)} ${f1(x + 1.6)} ${f1(mid + 1.5)}" fill="none" stroke="#c89e5a" stroke-width="1.2" stroke-linecap="round"/>`;
    out += s.ball(x, yTop, 4.4, 4.4, '#e3a652', { sw: 0.75, shine: 0.6 });
    out += s.ball(x, yBot, 4.4, 4.4, '#e3a652', { sw: 0.75, shine: 0.6 });
  }
  return out;
};

/** 1. Osmosis & tonicity: hypotonic (swollen/lysing), isotonic (normal biconcave), hypertonic (crenated) RBCs. */
export function osmosisTonicity(t = {}) {
  const s = studio('pc-osm');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const waterCol = dark ? '#6ec4eb' : '#2c82b8';

  const well = (cx, col) =>
    `<circle cx="${cx}" cy="84" r="38" fill="${s.radial([[0, col, dark ? 0.22 : 0.28], [1, col, dark ? 0.08 : 0.12]], { cx: 0.4, cy: 0.35, r: 0.75 })}" stroke="${col}" stroke-opacity="0.45" stroke-width="1.2"/>`;

  // Left: Hypotonic — plump swollen pale-coral RBC with inward water arrows.
  const hypo = well(48, '#5eb3e0')
    + `<circle cx="48" cy="84" r="24" fill="${s.radial([[0, '#f5a8a0'], [0.55, '#dc5b53'], [1, '#9c2d28']], { cx: 0.36, cy: 0.32, r: 0.78 })}" stroke="#7f201b" stroke-width="1.35"/>`
    + `<path d="M67 68L72 62M69 75L76 74" stroke="#df685c" stroke-width="1.8" stroke-linecap="round"/>`
    + `<path d="M18 60L30 70M18 108L30 98M78 108L66 98" fill="none" stroke="${waterCol}" stroke-width="2.4" stroke-linecap="round"/>`
    + arrowHead(32, 72, 12, 10, waterCol, 6.5)
    + arrowHead(32, 96, 12, -10, waterCol, 6.5)
    + arrowHead(64, 96, -12, -10, waterCol, 6.5)
    + txt(48, 142, 'Hypotonic', ink, 11.5)
    + txt(48, 157, 'H₂O in (lysis)', waterCol, 9.5, 'middle', 600);

  // Center: Isotonic — classic biconcave crimson RBC with balanced H2O exchange.
  const iso = well(136, '#58b0a0')
    + `<ellipse cx="136" cy="84" rx="22" ry="18" fill="${s.radial([[0, '#ee8c82'], [0.48, '#d44842'], [1, '#8c201b']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#741a16" stroke-width="1.35"/>`
    + `<ellipse cx="136" cy="84" rx="10" ry="7.2" fill="${s.radial([[0, '#8c221d'], [0.7, '#b8352f'], [1, '#da5852']], { cx: 0.58, cy: 0.62, r: 0.85 })}"/>`
    + `<path d="M104 64L114 70M168 104L158 98" fill="none" stroke="${waterCol}" stroke-width="2.2" stroke-linecap="round"/>`
    + arrowHead(116, 71, 10, 6, waterCol, 6)
    + arrowHead(103, 63, -10, -6, waterCol, 6)
    + arrowHead(156, 97, -10, -6, waterCol, 6)
    + arrowHead(169, 105, 10, 6, waterCol, 6)
    + txt(136, 142, 'Isotonic', ink, 11.5)
    + txt(136, 157, 'Equilibrium', dark ? '#7fd4c4' : '#2d7d70', 9.5, 'middle', 600);

  // Right: Hypertonic — crenated spiky shrunken RBC with outward water arrows.
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const r = i % 2 === 0 ? 17 : 10.5;
    pts.push([224 + Math.cos(a) * r, 84 + Math.sin(a) * r]);
  }
  const crenate = `<path d="${smooth(pts, true)}" fill="${s.radial([[0, '#d8645a'], [0.55, '#a82d28'], [1, '#6c1714']], { cx: 0.36, cy: 0.32, r: 0.8 })}" stroke="#591210" stroke-width="1.3"/>`;
  const hyper = well(224, '#e09a52')
    + crenate
    + `<path d="M208 70L196 60M208 98L196 108M240 70L252 60M240 98L252 108" fill="none" stroke="${waterCol}" stroke-width="2.3" stroke-linecap="round"/>`
    + arrowHead(194, 58, -12, -10, waterCol, 6.5)
    + arrowHead(194, 110, -12, 10, waterCol, 6.5)
    + arrowHead(254, 58, 12, -10, waterCol, 6.5)
    + arrowHead(254, 110, 12, 10, waterCol, 6.5)
    + txt(224, 142, 'Hypertonic', ink, 11.5)
    + txt(224, 157, 'H₂O out (crenate)', dark ? '#f0b878' : '#b86c22', 9.5, 'middle', 600);

  return art(272, 174, s, `${hypo}${iso}${hyper}`);
}

/** 2. Resting membrane potential (-70 mV): Na+/K+-ATPase, K+ leak channel, and transmembrane charge separation. */
export function restingMembranePotential(t = {}) {
  const s = studio('pc-rmp');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const naCol = dark ? '#f28b78' : '#c94b38';
  const kCol = dark ? '#b8a2f0' : '#6c52b5';

  // Subtle ECF / ICF background bands.
  const bg = `<rect x="12" y="14" width="236" height="62" rx="10" fill="${dark ? '#233042' : '#eef5fb'}" opacity="0.72"/>`
    + `<rect x="12" y="122" width="236" height="62" rx="10" fill="${dark ? '#2a2433' : '#f7f1fa'}" opacity="0.72"/>`;

  // Lipid bilayer with gaps for pump (x=66..106) and K+ leak channel (x=162..194).
  const mem = bilayerStrip(s, 18, 242, 82, 116, 23, (x) => (x > 64 && x < 108) || (x > 160 && x < 196));

  // Na+/K+-ATPase pump (teal globular oval spanning membrane).
  const pump = `<rect x="67" y="72" width="38" height="54" rx="16" fill="${s.radial([[0, '#a8e4da'], [0.55, '#4c9e91'], [1, '#2a685e']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#23544c" stroke-width="1.4"/>`
    + `<path d="M80 124V54" stroke="${naCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(80, 48, 0, -1, naCol, 7.5)
    + `<path d="M93 74V142" stroke="${kCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(93, 148, 0, 1, kCol, 7.5)
    + `<rect x="64" y="154" width="44" height="17" rx="8.5" fill="${s.dome('#f0c25c', { shine: 0.5 })}" stroke="#9a701e" stroke-width="1"/>`
    + txt(86, 166, 'ATP', '#4a3408', 9.5);

  // K+ leak channel (paired indigo subunits with open central pore).
  const leak = `<rect x="161" y="74" width="13" height="50" rx="6.5" fill="${s.dome('#7c6cc4', { shine: 0.55 })}" stroke="#443680" stroke-width="1.3"/>`
    + `<rect x="182" y="74" width="13" height="50" rx="6.5" fill="${s.dome('#7c6cc4', { shine: 0.55 })}" stroke="#443680" stroke-width="1.3"/>`
    + `<path d="M178 142V54" stroke="${kCol}" stroke-width="3.2" stroke-linecap="round"/>`
    + arrowHead(178, 48, 0, -1, kCol, 7.5);

  // Charge rows (+ outside, - inside).
  const signs = [26, 46, 124, 144, 214, 232].map((x) =>
    txt(x, 71, '+', naCol, 13) + txt(x, 136, '−', dark ? '#8eb8eb' : '#3566a0', 14)).join('');

  // Voltage readout pill (-70 mV).
  const volt = `<rect x="166" y="151" width="70" height="24" rx="12" fill="${dark ? '#1c2430' : '#ffffff'}" stroke="${dark ? '#6ea6d8' : '#3d6ea3'}" stroke-width="1.5"/>`
    + txt(201, 167, '−70 mV', dark ? '#98cbf5' : '#2a5588', 11.5);

  const lbls = txt(32, 30, 'ECF', ink, 10.5, 'start')
    + txt(32, 174, 'ICF', ink, 10.5, 'start')
    + txt(80, 40, '3 Na⁺', naCol, 10.5)
    + txt(118, 152, '2 K⁺', kCol, 10.5)
    + txt(178, 39, 'K⁺ leak', kCol, 10.5);

  return art(260, 196, s, `${bg}${mem}${pump}${leak}${signs}${volt}${lbls}`);
}

/** 3. Secondary active transport: Na+-glucose symport (cotransport) and Na+/Ca2+ antiport. */
export function secondaryActiveTransport(t = {}) {
  const s = studio('pc-sat');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const naCol = dark ? '#f28b78' : '#c94b38';
  const gluCol = dark ? '#7fd49c' : '#2e8854';
  const caCol = dark ? '#c2a6f5' : '#7450b8';

  const mem = bilayerStrip(s, 18, 242, 82, 114, 23, (x) => (x > 46 && x < 98) || (x > 162 && x < 214));

  // Left: Symporter (golden-amber carrier, Na+ and Glucose both moving downward into cell).
  const sym = `<path d="M50 72C46 84 46 112 50 124H94C98 112 98 84 94 72Z" fill="${s.radial([[0, '#f5d48e'], [0.55, '#d99a42'], [1, '#98641e']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#784d15" stroke-width="1.4"/>`
    + `<path d="M64 46V146" stroke="${naCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(64, 152, 0, 1, naCol, 7.5)
    + `<path d="M80 46V146" stroke="${gluCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(80, 152, 0, 1, gluCol, 7.5)
    + s.ball(64, 34, 6.5, 6.5, '#e26a58', { sw: 0.8 })
    + `<polygon points="80,26 87,30 87,38 80,42 73,38 73,30" fill="${s.dome('#5eb87c', { shine: 0.55 })}" stroke="#276e42" stroke-width="1"/>`;

  // Right: Antiporter (teal-blue carrier, Na+ moving downward, Ca2+ pumped upward).
  const anti = `<path d="M166 72C162 84 162 112 166 124H210C214 112 214 84 210 72Z" fill="${s.radial([[0, '#a6dcf0'], [0.55, '#4c94b8'], [1, '#295f7c']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#1f4961" stroke-width="1.4"/>`
    + `<path d="M180 46V146" stroke="${naCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(180, 152, 0, 1, naCol, 7.5)
    + `<path d="M196 150V50" stroke="${caCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(196, 44, 0, -1, caCol, 7.5)
    + s.ball(180, 34, 6.5, 6.5, '#e26a58', { sw: 0.8 })
    + s.ball(196, 162, 6.5, 6.5, '#8e6fd4', { sw: 0.8 });

  const lbls = txt(50, 22, 'Na⁺', naCol, 10)
    + txt(96, 22, 'Glucose', gluCol, 10)
    + txt(166, 22, 'Na⁺', naCol, 10)
    + txt(216, 40, 'Ca²⁺', caCol, 10)
    + txt(72, 178, 'Symport', ink, 11.5)
    + txt(188, 178, 'Antiport', ink, 11.5);

  return art(260, 194, s, `${mem}${sym}${anti}${lbls}`);
}

/** 4. Epithelial cell junctions: tight junction, desmosome, and gap junction between two cells. */
export function cellJunctions(t = {}) {
  const s = studio('pc-cjn');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const sub = dark ? '#98a8bc' : '#556478';

  // Two polarized columnar epithelial cells with apical microvilli at top and basal lamina at bottom.
  const leftCell = `<path d="M18 36C18 24 26 24 26 36C26 24 34 24 34 36C34 24 42 24 42 36C42 24 50 24 50 36C50 24 58 24 58 36C58 24 66 24 66 36C66 24 72 26 72 38V178H18Z" fill="${s.radial([[0, '#fae4ce'], [0.65, '#ebc19a'], [1, '#cf996b']], { cx: 0.35, cy: 0.25, r: 0.85 })}" stroke="#9a6840" stroke-width="1.35"/>`;
  const rightCell = `<path d="M88 38C88 26 94 24 94 36C94 24 102 24 102 36C102 24 110 24 110 36C110 24 118 24 118 36C118 24 126 24 126 36C126 24 134 24 134 36C134 24 142 24 142 36V178H88Z" fill="${s.radial([[0, '#fae4ce'], [0.65, '#ebc19a'], [1, '#cf996b']], { cx: 0.35, cy: 0.25, r: 0.85 })}" stroke="#9a6840" stroke-width="1.35"/>`;
  // Basal lamina strip.
  const basal = `<rect x="14" y="178" width="132" height="10" rx="4" fill="${s.dome('#9eaec4', { shine: 0.4 })}" stroke="#5b6d84" stroke-width="1.1"/>`;

  // 1) Tight junction (y=48..76): criss-cross teal claudin/occludin sealing strands.
  const tight = `<path d="M72 52L88 60M88 52L72 60M72 62L88 70M88 62L72 70M72 72L88 78M88 72L72 78" stroke="#368f84" stroke-width="2.4" stroke-linecap="round"/>`
    + [52, 62, 72].map((y) => s.ball(72, y, 2.8, 2.8, '#4cb2a4', { sw: 0.5 }) + s.ball(88, y, 2.8, 2.8, '#4cb2a4', { sw: 0.5 })).join('');

  // 2) Desmosome (y=96..126): paired terracotta plaques + cadherin bridge + intermediate filaments.
  const desmo = `<rect x="64" y="96" width="8" height="30" rx="3.5" fill="${s.dome('#c95848', { shine: 0.45 })}" stroke="#7f2b20" stroke-width="1"/>`
    + `<rect x="88" y="96" width="8" height="30" rx="3.5" fill="${s.dome('#c95848', { shine: 0.45 })}" stroke="#7f2b20" stroke-width="1"/>`
    + [101, 108, 115, 121].map((y) => `<path d="M72 ${y}H88" stroke="#b5483a" stroke-width="1.8"/>`).join('')
    + `<path d="M64 102C48 96 42 84 34 80M64 111C46 111 38 110 28 112M64 120C48 126 42 138 34 142" fill="none" stroke="#9e3d32" stroke-width="1.5" stroke-linecap="round"/>`
    + `<path d="M96 102C112 96 118 84 126 80M96 111C114 111 122 110 132 112M96 120C112 126 118 138 126 142" fill="none" stroke="#9e3d32" stroke-width="1.5" stroke-linecap="round"/>`;

  // 3) Gap junction (y=144..168): paired blue-violet connexon channel barrels.
  const gap = [147, 160].map((y) =>
    `<rect x="67" y="${y}" width="26" height="8" rx="4" fill="${s.dome('#6d8fd4', { shine: 0.55 })}" stroke="#35528c" stroke-width="1"/>`
    + `<path d="M69 ${y + 4}H91" stroke="#eef6ff" stroke-width="1.6" stroke-dasharray="2.5 2"/>`).join('');

  // Callout leaders and labels on right.
  const callouts = [
    [64, 'Tight', 'Seals gap', dark ? '#7fd4c4' : '#257368'],
    [111, 'Desmosome', 'Mechanical anchor', dark ? '#f09488' : '#a83c30'],
    [157, 'Gap junction', 'Ion & signal flow', dark ? '#92b6f0' : '#355c9e'],
  ].map(([y, title, desc, col]) =>
    `<path d="M144 ${y}H158" stroke="${col}" stroke-width="1.6" stroke-linecap="round"/>`
    + `<circle cx="144" cy="${y}" r="2.6" fill="${col}"/>`
    + txt(163, y - 1, title, ink, 11, 'start')
    + txt(163, y + 12, desc, sub, 9.2, 'start', 500)).join('');

  return art(256, 200, s, `${leftCell}${rightCell}${basal}${tight}${desmo}${gap}${callouts}`);
}

/** 5. Myosin-actin cross-bridge cycle: 4-step ATP-driven contraction cycle. */
export function crossBridgeCycle(t = {}) {
  const s = studio('pc-xbr');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const ringCol = dark ? '#6e839c' : '#8095ad';

  // Helper to render mini actin bead filament + crimson myosin head in one of 4 states.
  const miniActin = (x, y) => [0, 1, 2, 3, 4].map((i) =>
    s.ball(x + i * 10.5, y, 4.9, 4.9, '#e6b24c', { sw: 0.75, shine: 0.6 })).join('');

  const miniMyosin = (x, y, ang, attached, badge, badgePos = 'right') => {
    const rad = (ang * Math.PI) / 180;
    const hx = x + Math.cos(rad) * 15;
    const hy = y + Math.sin(rad) * 15;
    const shaft = `<path d="M${x - 16} ${y + 10}H${x + 18}" stroke="#b8423a" stroke-width="5.2" stroke-linecap="round"/>`
      + `<path d="M${x} ${y + 10}L${f1(hx)} ${f1(hy)}" stroke="#c84c44" stroke-width="4" stroke-linecap="round"/>`;
    const head = s.ball(hx, hy, 6.8, 5.4, '#d9544a', { sw: 0.9, shine: 0.55 });
    const bw = badge ? badge.length * 5.6 + 8 : 0;
    const bx = badgePos === 'left' ? hx - bw - 8 : hx + 7;
    const by = badgePos === 'left' ? hy + 1 : hy - 7;
    const bdg = badge ? `<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(bw)}" height="13" rx="6.5" fill="${s.dome(badge === 'ATP' ? '#f0c25c' : '#8ec4e8', { shine: 0.5 })}" stroke="#44566a" stroke-width="0.8"/>`
      + txt(bx + bw / 2, by + 9.5, badge, '#1e2733', 8) : '';
    const slide = attached === 'power' ? `<path d="M${x + 26} ${y - 20}H${x + 6}" stroke="${dark ? '#7fd4c4' : '#2b8274'}" stroke-width="2.2" stroke-linecap="round"/>` + arrowHead(x + 2, y - 20, -1, 0, dark ? '#7fd4c4' : '#2b8274', 5.5) : '';
    return shaft + head + bdg + slide;
  };

  // Central clockwise cycle arrows connecting the 4 stages.
  const cx = 136; const cy = 114; const R = 36;
  const arcSeg = (a1, a2) => {
    const r1 = (a1 * Math.PI) / 180; const r2 = (a2 * Math.PI) / 180;
    const x1 = cx + R * Math.cos(r1); const y1 = cy + R * Math.sin(r1);
    const x2 = cx + R * Math.cos(r2); const y2 = cy + R * Math.sin(r2);
    const tx = -Math.sin(r2); const ty = Math.cos(r2);
    return `<path d="M${f1(x1)} ${f1(y1)}A${R} ${R} 0 0 1 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${ringCol}" stroke-width="2.5" stroke-linecap="round"/>`
      + arrowHead(x2 + tx * 2, y2 + ty * 2, tx, ty, ringCol, 6.2);
  };
  const wheel = arcSeg(-65, -20) + arcSeg(25, 70) + arcSeg(115, 160) + arcSeg(205, 250);

  // Stage 1 (Top): Cross-bridge binds actin.
  const st1 = miniActin(115, 20) + miniMyosin(136, 36, -75, 'bind', 'ADP·Pᵢ', 'right') + txt(136, 61, '1. Bind', ink, 10);
  // Stage 2 (Right): Power stroke pulls actin left.
  const st2 = miniActin(194, 104) + miniMyosin(214, 122, -135, 'power', '') + txt(216, 148, '2. Power stroke', ink, 10);
  // Stage 3 (Bottom): ATP binds & detaches myosin head.
  const st3 = miniActin(115, 174) + miniMyosin(136, 198, -110, 'off', 'ATP', 'right') + txt(136, 224, '3. ATP detach', ink, 10);
  // Stage 4 (Left): ATP hydrolysis re-cocks head (badge placed left of myosin neck, clear of actin & ring).
  const st4 = miniActin(22, 100) + miniMyosin(54, 126, -65, 'off', 'ADP·Pᵢ', 'left') + txt(48, 152, '4. Hydrolysis', ink, 10);

  return art(272, 236, s, `${wheel}${st1}${st2}${st3}${st4}`);
}

/** 6. Sarcomere length-tension curve with compressed, optimal, and overstretched sarcomere insets. */
export function lengthTensionCurve(t = {}) {
  const s = studio('pc-ltc');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const axisCol = dark ? '#8ea0b5' : '#4a5a6e';
  const curveCol = dark ? '#78cfbf' : '#2c887a';

  // Axes.
  const axes = `<path d="M40 24V168H246" fill="none" stroke="${axisCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + arrowHead(40, 20, 0, -1, axisCol, 6.5)
    + arrowHead(250, 168, 1, 0, axisCol, 6.5);

  // Shaded optimal plateau band (2.0 - 2.2 um).
  const band = `<rect x="116" y="42" width="38" height="126" fill="${dark ? '#4ea898' : '#58b4a4'}" opacity="0.16"/>`;

  // Gordon-Huxley-Julian length-tension curve (ascending -> plateau -> descending).
  const curvePts = [[54, 164], [74, 120], [96, 72], [116, 52], [154, 52], [186, 98], [222, 164]];
  const curve = `<path d="${poly(curvePts)}" fill="none" stroke="${curveCol}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`
    + s.ball(74, 120, 4.2, 4.2, '#e27a58', { sw: 0.7 })
    + s.ball(135, 52, 4.5, 4.5, '#3da08e', { sw: 0.7 })
    + s.ball(200, 124, 4.2, 4.2, '#6d92c8', { sw: 0.7 });

  // Mini sarcomere helper (Z-discs + blue thin actin + thick crimson myosin bar).
  const miniSarc = (cx, cy, w, thinLen) => {
    const xL = cx - w / 2; const xR = cx + w / 2;
    return `<rect x="${f1(xL - 3)}" y="${f1(cy - 10)}" width="${f1(w + 6)}" height="20" rx="4" fill="${dark ? '#232c38' : '#f4f7fa'}" stroke="${axisCol}" stroke-opacity="0.45" stroke-width="0.9"/>`
      + `<path d="M${f1(xL)} ${cy - 7}V${cy + 7}M${f1(xR)} ${cy - 7}V${cy + 7}" stroke="${dark ? '#b4c2d4' : '#3a4a5e'}" stroke-width="2.4" stroke-linecap="round"/>`
      + `<path d="M${f1(xL)} ${cy - 4}H${f1(xL + thinLen)}M${f1(xL)} ${cy + 4}H${f1(xL + thinLen)}M${f1(xR)} ${cy - 4}H${f1(xR - thinLen)}M${f1(xR)} ${cy + 4}H${f1(xR - thinLen)}" stroke="#5c92cc" stroke-width="1.8" stroke-linecap="round"/>`
      + `<path d="M${f1(cx - 11)} ${cy}H${f1(cx + 11)}" stroke="#d45248" stroke-width="3.4" stroke-linecap="round"/>`;
  };

  // Three mini sarcomere states cleanly positioned in open whitespace above their respective limbs.
  const insets = miniSarc(66, 78, 24, 16)
    + miniSarc(135, 28, 38, 16)
    + miniSarc(212, 82, 50, 15);

  const lbls = `<text x="18" y="100" text-anchor="middle" transform="rotate(-90 18 100)" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="${ink}">Tension (%)</text>`
    + txt(144, 189, 'Sarcomere length (µm)', ink, 11)
    + txt(135, 70, 'Optimal', curveCol, 9.5)
    + txt(66, 63, 'Short', dark ? '#f0a288' : '#b85032', 8.8)
    + txt(212, 66, 'Stretched', dark ? '#92b6eb' : '#3a66a3', 8.8);

  return art(264, 200, s, `${band}${axes}${curve}${insets}${lbls}`);
}

/** 7. Saltatory conduction along a myelinated axon (action potential leaping node to node). */
export function saltatoryConduction(t = {}) {
  const s = studio('pc-sal');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const jumpCol = dark ? '#f5b84c' : '#d88218';
  const naCol = dark ? '#f28b78' : '#c94b38';

  // Continuous golden-cream axon core running left to right.
  const axon = `<rect x="12" y="92" width="240" height="22" rx="11" fill="${s.linear([[0, '#fce4a6'], [0.45, '#e8b95c'], [1, '#b8842e']], [0, 0, 0, 1])}" stroke="#8c621c" stroke-width="1.35"/>`;

  // Three plump softly shaded Schwann-cell myelin sheath cuffs with oval nuclei.
  const myelin = [26, 102, 178].map((x) =>
    `<rect x="${x}" y="80" width="58" height="46" rx="17" fill="${s.radial([[0, '#d8eef9'], [0.55, '#7cb8db'], [1, '#447ea6']], { cx: 0.36, cy: 0.28, r: 0.8 })}" stroke="#316184" stroke-width="1.35"/>`
    + `<ellipse cx="${x + 29}" cy="87" rx="8.5" ry="3.4" fill="${s.dome('#5c72b8', { shine: 0.45 })}" stroke="#36467a" stroke-width="0.7"/>`
  ).join('');

  // Exposed Nodes of Ranvier with tiny coral Na+ channel markers and inward Na+ arrows.
  const nodes = [93, 169].map((x) =>
    `<circle cx="${x}" cy="92" r="2.6" fill="${naCol}"/><circle cx="${x}" cy="114" r="2.6" fill="${naCol}"/>`
    + `<path d="M${x} 138V122" stroke="${naCol}" stroke-width="2.4" stroke-linecap="round"/>`
    + arrowHead(x, 118, 0, -1, naCol, 5.8)
    + txt(x, 150, 'Na⁺', naCol, 9.5)
  ).join('');

  // Sweeping golden-amber saltatory action potential arcs leaping over the myelin sheaths!
  const leaps = `<path d="M22 68C40 28 72 28 89 72" fill="none" stroke="${jumpCol}" stroke-width="3.6" stroke-linecap="round"/>`
    + arrowHead(91, 77, 14, 28, jumpCol, 8)
    + `<path d="M97 72C116 26 148 26 165 72" fill="none" stroke="${jumpCol}" stroke-width="3.6" stroke-linecap="round"/>`
    + arrowHead(167, 77, 14, 28, jumpCol, 8)
    + `<path d="M173 72C192 26 224 26 244 64" fill="none" stroke="${jumpCol}" stroke-width="3.6" stroke-linecap="round"/>`
    + arrowHead(247, 70, 16, 26, jumpCol, 8);

  const lbls = txt(55, 142, 'Myelin', dark ? '#8ec8eb' : '#2d668c', 10)
    + txt(131, 22, 'Saltatory jump', jumpCol, 11)
    + txt(131, 168, 'Nodes of Ranvier', ink, 10.5);

  return art(264, 178, s, `${axon}${myelin}${nodes}${leaps}${lbls}`);
}

/** 8. Synaptic summation: subthreshold EPSP, IPSP dip, and summated EPSPs crossing threshold to fire an AP. */
export function synapticSummation(t = {}) {
  const s = studio('pc-sum');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const axisCol = dark ? '#8ea0b5' : '#4a5a6e';
  const epspCol = dark ? '#76d49c' : '#2a8f58';
  const ipspCol = dark ? '#86b4f0' : '#356eb8';
  const apCol = dark ? '#f27c72' : '#c93c34';

  const axes = `<path d="M40 20V164H246" fill="none" stroke="${axisCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + arrowHead(40, 16, 0, -1, axisCol, 6)
    + arrowHead(250, 164, 1, 0, axisCol, 6);

  // Resting (-70 mV) and Threshold (-55 mV) reference lines.
  const refs = `<path d="M40 132H242" stroke="${axisCol}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>`
    + `<path d="M40 104H242" stroke="${apCol}" stroke-width="1.4" stroke-dasharray="5 3.5" opacity="0.8"/>`;

  // Trace: baseline -> single EPSP -> baseline -> IPSP dip -> baseline -> 2 stacked EPSPs -> Action Potential spike -> hyperpolarization.
  const epsp1 = `<path d="M42 132H54C60 132 64 116 70 116C76 116 80 132 88 132" fill="none" stroke="${epspCol}" stroke-width="3" stroke-linecap="round"/>`;
  const ipsp1 = `<path d="M88 132H96C102 132 106 149 112 149C118 149 122 132 130 132" fill="none" stroke="${ipspCol}" stroke-width="3" stroke-linecap="round"/>`;
  const summ = `<path d="M130 132H140C146 132 150 118 156 118C160 118 162 121 165 119C170 115 174 106 179 104" fill="none" stroke="${epspCol}" stroke-width="3.2" stroke-linecap="round"/>`;
  const ap = `<path d="M179 104C184 96 188 34 194 34C200 34 205 144 214 146C222 148 228 132 242 132" fill="none" stroke="${apCol}" stroke-width="3.4" stroke-linecap="round"/>`;

  const lbls = txt(24, 108, '−55', apCol, 9.5)
    + txt(24, 136, '−70', axisCol, 9.5)
    + txt(70, 111, 'EPSP', epspCol, 9.5)
    + txt(112, 161, 'IPSP', ipspCol, 10)
    + txt(156, 94, 'Sum', epspCol, 9.5)
    + txt(220, 44, 'AP', apCol, 11.5)
    + txt(110, 97, 'Threshold', apCol, 9.2)
    + txt(144, 184, 'Time', ink, 10.5);

  return art(260, 194, s, `${axes}${refs}${epsp1}${ipsp1}${summ}${ap}${lbls}`);
}

/** 9. Cerebral cortex functional lobes: Frontal, Parietal, Occipital, Temporal + Cerebellum & Brainstem. */
export function brainLobes(t = {}) {
  const s = studio('pc-blb');
  const dark = isDark(t);

  // Brainstem (pons + medulla curving down).
  const stem = `<path d="M126 128C124 146 130 164 138 184H156C150 166 150 148 154 132Z" fill="${s.radial([[0, '#ede4d8'], [0.6, '#c8baa8'], [1, '#988874']], { cx: 0.35, cy: 0.3, r: 0.85 })}" stroke="#786958" stroke-width="1.35"/>`;

  // Cerebellum (inferior-posterior striated rose-coral organ).
  const cereb = `<path d="M148 124C168 118 196 122 206 136C212 148 200 166 180 168C162 170 148 158 146 142Z" fill="${s.radial([[0, '#f2b8b0'], [0.55, '#cf766c'], [1, '#94443c']], { cx: 0.36, cy: 0.3, r: 0.82 })}" stroke="#75332c" stroke-width="1.35"/>`
    + `<path d="M154 136C170 132 188 134 200 140M152 146C168 142 188 144 200 150M156 156C170 154 184 156 194 158" fill="none" stroke="#8c3c34" stroke-width="1.15" stroke-linecap="round" opacity="0.65"/>`;

  // Frontal lobe (anterior-left, sky blue).
  const frontal = `<path d="M30 98C26 62 52 28 96 22C112 20 124 22 132 26C124 52 118 76 110 98C88 106 58 112 38 108C32 106 30 102 30 98Z" fill="${s.radial([[0, '#b8d8f6'], [0.55, '#689cd4'], [1, '#3d6ea3']], { cx: 0.34, cy: 0.28, r: 0.82 })}" stroke="#2e5682" stroke-width="1.4"/>`;

  // Parietal lobe (superior-posterior, sage teal).
  const parietal = `<path d="M132 26C160 26 186 38 202 58C190 74 176 86 160 96C144 96 126 98 110 98C118 76 124 52 132 26Z" fill="${s.radial([[0, '#b8ebe0'], [0.55, '#58ad9a'], [1, '#337a6b']], { cx: 0.36, cy: 0.28, r: 0.82 })}" stroke="#265e52" stroke-width="1.4"/>`;

  // Occipital lobe (posterior-most, soft lavender).
  const occipital = `<path d="M202 58C218 74 224 98 214 118C206 128 190 130 176 126C170 116 164 106 160 96C176 86 190 74 202 58Z" fill="${s.radial([[0, '#ded4f5'], [0.55, '#9680c8'], [1, '#644e98']], { cx: 0.36, cy: 0.3, r: 0.82 })}" stroke="#4c3978" stroke-width="1.4"/>`;

  // Temporal lobe (inferior-lateral below Sylvian fissure, warm amber-peach).
  const temporal = `<path d="M84 102C106 94 136 92 160 96C166 108 172 118 176 126C160 134 136 138 110 134C90 130 78 118 84 102Z" fill="${s.radial([[0, '#fae0b8'], [0.55, '#e29d56'], [1, '#ad6a28']], { cx: 0.35, cy: 0.3, r: 0.82 })}" stroke="#864f1c" stroke-width="1.4"/>`;

  // Subtle cortical sulci creases for realistic anatomical feel.
  const sulci = `<path d="M46 72C62 66 78 72 90 66M58 48C74 44 88 50 102 44M136 52C152 48 166 56 180 54M136 74C152 70 166 76 176 72M104 114C122 110 140 114 154 112" fill="none" stroke="#ffffff" stroke-opacity="0.32" stroke-width="1.6" stroke-linecap="round"/>`;

  const lbls = txt(74, 72, 'Frontal', '#ffffff', 10.5)
    + txt(156, 66, 'Parietal', '#ffffff', 10.5)
    + txt(196, 102, 'Occip.', '#ffffff', 9.5)
    + txt(128, 120, 'Temporal', '#ffffff', 10)
    + txt(178, 152, 'Cereb.', '#ffffff', 9)
    + txt(146, 194, 'Brainstem', dark ? '#c8d4e4' : '#505e70', 9.5);

  return art(244, 202, s, `${stem}${cereb}${frontal}${parietal}${occipital}${temporal}${sulci}${lbls}`);
}

/** 10. Hypothalamic-pituitary-adrenal (HPA) stress axis with negative feedback loop. */
export function hpaAxis(t = {}) {
  const s = studio('pc-hpa');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const fwdCol = dark ? '#7ec4e8' : '#3276a8';
  const negCol = dark ? '#f27c72' : '#c93c34';

  const box = (x, y, w, h, c1, c2, stroke, label, sublabel) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${s.linear([[0, c1], [1, c2]], [0, 0, 0, 1])}" stroke="${stroke}" stroke-width="1.4"/>`
    + txt(x + w / 2, y + (sublabel ? 17 : 22), label, '#ffffff', 11)
    + (sublabel ? txt(x + w / 2, y + 30, sublabel, '#f4f8fc', 8.8, 'middle', 500) : '');

  const n1 = box(26, 16, 132, 38, '#9c86cf', '#6b53a3', '#523d82', 'Hypothalamus', 'Stress input');
  const n2 = box(26, 86, 132, 38, '#e89668', '#c46438', '#964724', 'Anterior Pituitary', 'Corticotrophs');
  const n3 = box(26, 156, 132, 38, '#e8b648', '#b8821c', '#8a5e10', 'Adrenal Cortex', 'Cortisol release');

  // Forward cascade arrows (CRH, ACTH).
  const fwd = `<path d="M92 54V79" stroke="${fwdCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(92, 84, 0, 1, fwdCol, 7.2)
    + txt(104, 73, 'CRH', fwdCol, 10.5, 'start')
    + `<path d="M92 124V149" stroke="${fwdCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(92, 154, 0, 1, fwdCol, 7.2)
    + txt(104, 143, 'ACTH', fwdCol, 10.5, 'start');

  // Sweeping dashed crimson negative feedback loop from Cortisol back to Pituitary & Hypothalamus.
  const neg = `<path d="M158 175H204C214 175 218 168 218 158V48C218 38 212 34 202 34H166" fill="none" stroke="${negCol}" stroke-width="2.6" stroke-dasharray="5 3.5" stroke-linecap="round"/>`
    + `<path d="M218 105H166" fill="none" stroke="${negCol}" stroke-width="2.6" stroke-dasharray="5 3.5" stroke-linecap="round"/>`
    + `<path d="M165 28V40M165 99V111" stroke="${negCol}" stroke-width="3" stroke-linecap="round"/>`
    + s.ball(218, 105, 8.5, 8.5, '#d94840', { sw: 0.9 })
    + txt(218, 109, '−', '#ffffff', 13)
    + `<text x="242" y="108" text-anchor="middle" transform="rotate(-90 242 108)" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" fill="${negCol}">Negative feedback</text>`
    + txt(92, 209, 'Cortisol → Target tissues', ink, 10);

  return art(256, 218, s, `${n1}${n2}${n3}${fwd}${neg}`);
}

/** 11. Blood glucose homeostasis: insulin (high glucose -> uptake) vs. glucagon (low glucose -> glycogenolysis). */
export function glucoseHomeostasis(t = {}) {
  const s = studio('pc-ghm');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const insCol = dark ? '#7fd4c4' : '#2b887a';
  const gluCol = dark ? '#f0a668' : '#c86c22';

  // Central homeostasis bar.
  const center = `<rect x="76" y="92" width="112" height="30" rx="15" fill="${s.linear([[0, '#6a9ed4'], [1, '#3e72a8']], [0, 0, 0, 1])}" stroke="#2d5682" stroke-width="1.4"/>`
    + txt(132, 111, 'Blood Glucose', '#ffffff', 11.5);

  // Upper loop: High Glucose -> Beta cells (Insulin) -> Liver/Muscle uptake -> Normal.
  const hiBox = `<rect x="18" y="24" width="102" height="32" rx="10" fill="${s.linear([[0, '#72c4b4'], [1, '#3e9282']], [0, 0, 0, 1])}" stroke="#2b6e62" stroke-width="1.3"/>`
    + txt(69, 39, 'Pancreas β-cells', '#ffffff', 10)
    + txt(69, 51, 'Insulin', '#e8fffb', 9.5);
  const hiTarget = `<rect x="148" y="24" width="98" height="32" rx="10" fill="${s.linear([[0, '#b67870'], [1, '#8c4c44']], [0, 0, 0, 1])}" stroke="#68342e" stroke-width="1.3"/>`
    + txt(197, 39, 'Liver & Muscle', '#ffffff', 10)
    + txt(197, 51, 'Glucose uptake', '#fceee8', 8.8, 'middle', 500);

  const hiArr = `<path d="M76 102C42 102 36 82 36 62" fill="none" stroke="${insCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(36, 58, 0, -1, insCol, 6.8)
    + `<path d="M120 40H141" stroke="${insCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(146, 40, 1, 0, insCol, 6.8)
    + `<path d="M226 56C226 84 214 102 194 102" fill="none" stroke="${insCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(190, 102, -1, 0, insCol, 6.8)
    + txt(46, 80, '↑ High', insCol, 9.5, 'start');

  // Lower loop: Low Glucose -> Alpha cells (Glucagon) -> Liver glycogenolysis -> Normal.
  const loBox = `<rect x="144" y="158" width="102" height="32" rx="10" fill="${s.linear([[0, '#eea45e'], [1, '#c4742a']], [0, 0, 0, 1])}" stroke="#945218" stroke-width="1.3"/>`
    + txt(195, 173, 'Pancreas α-cells', '#ffffff', 10)
    + txt(195, 185, 'Glucagon', '#fff5e6', 9.5);
  const loTarget = `<rect x="18" y="158" width="98" height="32" rx="10" fill="${s.linear([[0, '#b67870'], [1, '#8c4c44']], [0, 0, 0, 1])}" stroke="#68342e" stroke-width="1.3"/>`
    + txt(67, 173, 'Liver', '#ffffff', 10)
    + txt(67, 185, 'Glycogenolysis', '#fceee8', 8.8, 'middle', 500);

  const loArr = `<path d="M188 114C222 114 226 132 226 152" fill="none" stroke="${gluCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(226, 156, 0, 1, gluCol, 6.8)
    + `<path d="M144 174H123" stroke="${gluCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(118, 174, -1, 0, gluCol, 6.8)
    + `<path d="M36 158C36 130 48 114 70 114" fill="none" stroke="${gluCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(74, 114, 1, 0, gluCol, 6.8)
    + txt(216, 139, '↓ Low', gluCol, 9.5, 'end');

  return art(264, 206, s, `${center}${hiBox}${hiTarget}${hiArr}${loBox}${loTarget}${loArr}${txt(132, 14, 'Negative-feedback loop', ink, 9.5, 'middle', 600)}`);
}

/** 12. Peptide (membrane receptor / 2nd messenger) vs. Steroid (intracellular receptor / DNA transcription) hormones. */
export function steroidVsPeptideHormone(t = {}) {
  const s = studio('pc-sph');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const pepCol = dark ? '#f28c78' : '#c94b38';
  const steCol = dark ? '#f2c45a' : '#b88218';

  // Continuous horizontal membrane across y=66..90 with gap for peptide receptor at x=54..80.
  const mem = bilayerStrip(s, 16, 250, 68, 92, 24, (x) => x > 50 && x < 84);
  const divider = `<path d="M134 16V194" stroke="${dark ? '#5a6a7e' : '#b8c4d2'}" stroke-width="1.3" stroke-dasharray="4 3"/>`;

  // LEFT HALF: Peptide hormone (hydrophilic) -> surface receptor -> cAMP 2nd messenger -> enzyme.
  const pepHormone = `<polygon points="67,26 76,35 67,44 58,35" fill="${s.dome('#e86c5a', { shine: 0.6 })}" stroke="#983224" stroke-width="1.1"/>`;
  const pepRec = `<path d="M54 54C54 64 58 68 67 68C76 68 80 64 80 54V98C80 104 74 108 67 108C60 108 54 104 54 98Z" fill="${s.radial([[0, '#a8e4da'], [0.55, '#4c9e91'], [1, '#2a685e']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#23544c" stroke-width="1.3"/>`;
  const pepCascade = `<path d="M67 45V56M67 110V130" stroke="${pepCol}" stroke-width="2.5" stroke-linecap="round"/>`
    + arrowHead(67, 135, 0, 1, pepCol, 6.5)
    + `<rect x="34" y="138" width="66" height="22" rx="11" fill="${s.dome('#f2b852', { shine: 0.5 })}" stroke="#9a6e1c" stroke-width="1.1"/>`
    + txt(67, 153, 'cAMP (2nd)', '#422c06', 9.5)
    + txt(67, 178, 'Fast enzyme', ink, 9.5, 'middle', 600)
    + txt(67, 190, 'response', ink, 9.5, 'middle', 600);

  // RIGHT HALF: Steroid hormone (lipophilic) diffuses through bilayer -> intracellular receptor -> Nucleus DNA.
  const hex = (cx, cy, r = 7.5) => {
    const p = Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3;
      return `${f1(cx + Math.cos(a) * r)},${f1(cy + Math.sin(a) * r)}`;
    }).join(' ');
    return `<polygon points="${p}" fill="${s.dome('#efc052', { shine: 0.6 })}" stroke="#9a701a" stroke-width="1.1"/>`;
  };
  const nucleus = `<ellipse cx="200" cy="158" rx="46" ry="28" fill="${s.radial([[0, '#ded4f5'], [0.55, '#9680c8'], [1, '#604a94']], { cx: 0.35, cy: 0.3, r: 0.85 })}" stroke="#483675" stroke-width="1.4"/>`
    + `<path d="M174 155Q188 145 200 155T226 155" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.85"/>`
    + txt(200, 173, 'DNA → mRNA', '#ffffff', 9);
  const icRec = `<path d="M188 112C184 112 182 118 186 122L194 128H206L214 122C218 118 216 112 212 112H206V119H194V112Z" fill="${s.dome('#5c96cc', { shine: 0.55 })}" stroke="#2f5b88" stroke-width="1.1"/>`;
  const steFlow = hex(200, 36)
    + `<path d="M200 46V104" stroke="${steCol}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(200, 109, 0, 1, steCol, 6.5)
    + hex(200, 114, 5.5)
    + `<path d="M200 128V142" stroke="${steCol}" stroke-width="2.5" stroke-linecap="round"/>`
    + arrowHead(200, 146, 0, 1, steCol, 6.2);

  const hdr = txt(67, 17, 'Peptide', pepCol, 11.5)
    + txt(200, 17, 'Steroid', steCol, 11.5);

  return art(266, 200, s, `${mem}${divider}${pepHormone}${pepRec}${pepCascade}${nucleus}${icRec}${steFlow}${hdr}`);
}

/** 13. Skeletal muscle pump and one-way venous valves driving venous return. */
export function venousValve(t = {}) {
  const s = studio('pc-vvl');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const flowCol = dark ? '#7fd4c4' : '#2a8578';
  const sqCol = dark ? '#f4a89a' : '#b83c32';

  // Flanking contracting skeletal muscles squeezing the middle vein segment.
  const musL = `<path d="M22 72C12 96 12 126 22 148C36 146 56 138 62 126C66 116 66 104 62 94C56 82 36 74 22 72Z" fill="${s.radial([[0, '#eda096'], [0.55, '#c95248'], [1, '#8c2822']], { cx: 0.35, cy: 0.3, r: 0.85 })}" stroke="#6c1c18" stroke-width="1.35"/>`;
  const musR = `<path d="M202 72C212 96 212 126 202 148C188 146 168 138 162 126C158 116 158 104 162 94C168 82 188 74 202 72Z" fill="${s.radial([[0, '#eda096'], [0.55, '#c95248'], [1, '#8c2822']], { cx: 0.65, cy: 0.3, r: 0.85 })}" stroke="#6c1c18" stroke-width="1.35"/>`;

  // Central vertical vein cutaway (pinched slightly in the middle by contracting muscles).
  const veinOuter = `<path d="M84 18C84 56 86 84 90 110C86 140 84 172 84 198H140C140 172 138 140 134 110C138 84 140 56 140 18Z" fill="${s.linear([[0, '#4468a2'], [0.5, '#6892cc'], [1, '#365588']], [0, 0, 1, 0])}" stroke="#28426c" stroke-width="1.45"/>`;
  const veinLumen = `<path d="M92 18C92 56 94 84 97 110C94 140 92 172 92 198H132C132 172 130 140 127 110C130 84 132 56 132 18Z" fill="${s.linear([[0, '#2a4678'], [0.5, '#4c74b0'], [1, '#243d6b']], [0, 0, 1, 0])}"/>`;

  // Upper valve: OPEN (cusps pushed open against walls allowing upward flow).
  const vOpen = `<path d="M92 78C96 68 100 58 102 48M132 78C128 68 124 58 122 48" fill="none" stroke="#dceaf8" stroke-width="3.6" stroke-linecap="round"/>`;
  // Lower valve: CLOSED (cusps meeting tightly at center blocking backflow).
  const vClosed = `<path d="M92 174C98 162 105 154 112 152C119 154 126 162 132 174" fill="none" stroke="#dceaf8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Upward venous return flow arrows & high-contrast inward muscle squeeze arrows.
  const arrows = `<path d="M112 136V34" stroke="${flowCol}" stroke-width="3.4" stroke-linecap="round"/>`
    + arrowHead(112, 26, 0, -1, flowCol, 8)
    + `<path d="M52 110H75" stroke="${sqCol}" stroke-width="2.8" stroke-linecap="round"/>`
    + arrowHead(81, 110, 1, 0, sqCol, 6.8)
    + `<path d="M172 110H149" stroke="${sqCol}" stroke-width="2.8" stroke-linecap="round"/>`
    + arrowHead(143, 110, -1, 0, sqCol, 6.8);

  const leaders = `<path d="M142 54H162M142 168H162" stroke="${ink}" stroke-width="1.2" stroke-opacity="0.55" stroke-linecap="round"/>`;
  const lbls = txt(166, 58, 'Open', ink, 10, 'start')
    + txt(166, 172, 'Closed', ink, 10, 'start')
    + txt(112, 214, 'Muscle pump → Heart', ink, 10.5);

  return art(228, 222, s, `${musL}${musR}${veinOuter}${veinLumen}${vOpen}${vClosed}${arrows}${leaders}${lbls}`);
}

/** 14. Blood-air respiratory membrane cross-section (alveolus, type I cell, fused basement membrane, capillary & RBC). */
export function respiratoryMembrane(t = {}) {
  const s = studio('pc-rmb');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const o2Col = dark ? '#6ec4f0' : '#227ab8';
  const co2Col = dark ? '#f0a664' : '#c86820';

  // Top: Alveolar airspace.
  const alv = `<rect x="16" y="14" width="224" height="50" rx="10" fill="${dark ? '#233648' : '#e6f4fc'}" stroke="${dark ? '#4d7698' : '#96c4e2'}" stroke-width="1.2"/>`
    + txt(56, 36, 'Alveolar air', dark ? '#98cff2' : '#24628c', 10.5);

  // Layer 1: Type I alveolar squamous epithelium + glossy surfactant film on top.
  const surf = `<path d="M20 62H236" stroke="#6ec2eb" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>`;
  const type1 = `<rect x="16" y="64" width="224" height="16" rx="6" fill="${s.linear([[0, '#f6d6b8'], [1, '#dca87a']], [0, 0, 0, 1])}" stroke="#a06e44" stroke-width="1.2"/>`
    + `<ellipse cx="56" cy="72" rx="12" ry="4.5" fill="${s.dome('#9a76b8', { shine: 0.45 })}"/>`;

  // Layer 2: Thin fused basement membrane (collagen IV strip).
  const bmem = `<rect x="16" y="81" width="224" height="10" rx="3" fill="${s.linear([[0, '#f0d884'], [1, '#cfa844']], [0, 0, 0, 1])}" stroke="#96741e" stroke-width="1"/>`;

  // Layer 3: Capillary endothelium.
  const endo = `<rect x="16" y="92" width="224" height="16" rx="6" fill="${s.linear([[0, '#f2b8b4'], [1, '#d6827c']], [0, 0, 0, 1])}" stroke="#984a44" stroke-width="1.2"/>`
    + `<ellipse cx="200" cy="100" rx="12" ry="4.5" fill="${s.dome('#8e64a8', { shine: 0.45 })}"/>`;

  // Bottom: Capillary lumen with plasma & two biconcave RBCs.
  const cap = `<rect x="16" y="109" width="224" height="62" rx="10" fill="${dark ? '#382226' : '#fcebec'}" stroke="${dark ? '#8e4c52' : '#dfa6aa'}" stroke-width="1.2"/>`
    + `<ellipse cx="96" cy="144" rx="26" ry="15" fill="${s.radial([[0, '#ee8c82'], [0.5, '#d44842'], [1, '#8c201b']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#701a16" stroke-width="1.3"/>`
    + `<ellipse cx="96" cy="144" rx="11" ry="5.5" fill="#9a2620" opacity="0.6"/>`
    + `<ellipse cx="196" cy="146" rx="24" ry="14" fill="${s.radial([[0, '#ee8c82'], [0.5, '#d44842'], [1, '#8c201b']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#701a16" stroke-width="1.3"/>`
    + `<ellipse cx="196" cy="146" rx="10" ry="5" fill="#9a2620" opacity="0.6"/>`;

  // Bold O2 (downward directly into RBC) and CO2 (upward into alveolus) diffusion arrows.
  const gases = `<path d="M106 42V126" stroke="${o2Col}" stroke-width="3.6" stroke-linecap="round"/>`
    + arrowHead(106, 132, 0, 1, o2Col, 8)
    + txt(106, 32, 'O₂', o2Col, 12)
    + `<path d="M154 132V50" stroke="${co2Col}" stroke-width="3.6" stroke-linecap="round"/>`
    + arrowHead(154, 44, 0, -1, co2Col, 8)
    + txt(154, 148, 'CO₂', co2Col, 12);

  const lbls = txt(128, 188, 'Blood–air barrier (~0.5 µm)', ink, 10.5);

  return art(256, 196, s, `${alv}${surf}${type1}${bmem}${endo}${cap}${gases}${lbls}`);
}

/** 15. CO2 transport in red blood cells: carbonic anhydrase (CA), H+ buffering by Hb, and Cl-/HCO3- chloride shift. */
export function co2TransportRbc(t = {}) {
  const s = studio('pc-c2r');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';
  const co2Col = dark ? '#f0a664' : '#c86820';
  const hco3Col = dark ? '#7fd4c4' : '#248274';
  const clCol = dark ? '#8eb8f2' : '#3266a8';

  // Tissue strip on far left + plasma backdrop.
  const tissue = `<rect x="10" y="26" width="24" height="150" rx="8" fill="${s.linear([[0, '#f2d0b4'], [1, '#d29c74']], [0, 0, 1, 0])}" stroke="#986844" stroke-width="1.2"/>`
    + `<text x="22" y="102" text-anchor="middle" transform="rotate(-90 22 102)" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#5a3418">Tissue</text>`;

  // Large cutaway Red Blood Cell in center.
  const rbc = `<ellipse cx="140" cy="100" rx="76" ry="68" fill="${s.radial([[0, '#f8d0cc'], [0.6, '#e68c86'], [1, '#bc4842']], { cx: 0.36, cy: 0.3, r: 0.85 })}" stroke="#8c2620" stroke-width="2.2"/>`
    + `<ellipse cx="140" cy="100" rx="66" ry="58" fill="${dark ? '#3d2224' : '#fff4f3'}" opacity="0.92"/>`;

  // CO2 entry from tissue into RBC -> CA badge -> H+ + HCO3-.
  const flow = `<path d="M36 86H76" stroke="${co2Col}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(82, 86, 1, 0, co2Col, 7)
    + txt(49, 76, 'CO₂', co2Col, 10.5)
    + txt(116, 89, 'CO₂ + H₂O', ink, 10)
    // Carbonic anhydrase (CA) enzyme pill.
    + `<rect x="102" y="96" width="28" height="16" rx="8" fill="${s.dome('#f0c25c', { shine: 0.5 })}" stroke="#9a701e" stroke-width="1"/>`
    + txt(116, 107.5, 'CA', '#4a3208', 9.5)
    + `<path d="M116 112V124" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`
    + arrowHead(116, 128, 0, 1, ink, 5.5)
    // Split into H+ (buffered by Hb) and HCO3-.
    + `<rect x="86" y="131" width="56" height="19" rx="9.5" fill="${s.dome('#c84e48', { shine: 0.45 })}" stroke="#7e2420" stroke-width="1"/>`
    + txt(114, 144, 'Hb · H⁺', '#ffffff', 9.5)
    + `<path d="M142 120L168 104" stroke="${hco3Col}" stroke-width="2.6" stroke-linecap="round"/>`
    + arrowHead(172, 102, 26, -16, hco3Col, 6.2);

  // Band 3 (AE1) Chloride shift antiporter embedded on right RBC wall.
  const band3 = `<rect x="202" y="76" width="22" height="48" rx="9.5" fill="${s.radial([[0, '#a8e4da'], [0.55, '#4c9e91'], [1, '#2a685e']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#23544c" stroke-width="1.35"/>`
    + `<path d="M180 92H254" stroke="${hco3Col}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(260, 92, 1, 0, hco3Col, 7)
    + txt(248, 80, 'HCO₃⁻', hco3Col, 10)
    + `<path d="M256 112H186" stroke="${clCol}" stroke-width="3" stroke-linecap="round"/>`
    + arrowHead(180, 112, -1, 0, clCol, 7)
    + txt(248, 127, 'Cl⁻', clCol, 10.5);

  const lbls = txt(140, 18, 'RBC CO₂ Transport & Chloride Shift', ink, 10.5)
    + txt(140, 188, 'Band 3 exchanger (Cl⁻ / HCO₃⁻)', ink, 10);

  return art(276, 198, s, `${tissue}${rbc}${flow}${band3}${lbls}`);
}

/** 16. Acute inflammation & leukocyte extravasation (diapedesis): rolling, adhesion, and transmigration. */
export function leukocyteDiapedesis(t = {}) {
  const s = studio('pc-dia');
  const dark = isDark(t);
  const ink = dark ? '#dce4ee' : '#2a3441';

  // Blood vessel lumen band (upper half).
  const lumen = `<rect x="12" y="18" width="240" height="72" rx="8" fill="${dark ? '#382226' : '#fdebec'}" stroke="${dark ? '#8e4c52' : '#dfa6aa'}" stroke-width="1.2"/>`
    + `<path d="M16 20H248" stroke="#c86862" stroke-width="4" stroke-linecap="round"/>`;

  // Row of endothelial cells lining bottom of vessel with a transmigration gap at x=162..188.
  const endoCell = (x, w) =>
    `<rect x="${x}" y="82" width="${w}" height="16" rx="7" fill="${s.linear([[0, '#f4c0b8'], [1, '#d68278']], [0, 0, 0, 1])}" stroke="#984a42" stroke-width="1.2"/>`
    + `<ellipse cx="${x + w / 2}" cy="90" rx="8" ry="3.4" fill="${s.dome('#8e64a8', { shine: 0.45 })}"/>`;
  const endo = endoCell(14, 46) + endoCell(62, 46) + endoCell(110, 48) + endoCell(192, 58);

  // Interstitial tissue region below vessel with green rod bacteria at bottom-right.
  const tissue = `<rect x="12" y="100" width="240" height="78" rx="8" fill="${dark ? '#242c36' : '#f4f6f0'}" opacity="0.72"/>`
    + `<rect x="210" y="142" width="18" height="7" rx="3.5" transform="rotate(-20 219 145)" fill="${s.dome('#62b06c', { shine: 0.55 })}" stroke="#2f6e38" stroke-width="1"/>`
    + `<rect x="220" y="156" width="18" height="7" rx="3.5" transform="rotate(18 229 159)" fill="${s.dome('#62b06c', { shine: 0.55 })}" stroke="#2f6e38" stroke-width="1"/>`
    + `<circle cx="198" cy="146" r="2.2" fill="#62b06c" opacity="0.7"/><circle cx="204" cy="136" r="1.8" fill="#62b06c" opacity="0.6"/>`;

  // Helper for multi-lobed neutrophil nucleus.
  const lobes = (pts) =>
    `<path d="${poly(pts)}" fill="none" stroke="#644a9c" stroke-width="2.2" stroke-linecap="round"/>`
    + pts.map(([x, y]) => s.ball(x, y, 4.4, 4.4, '#7d62ba', { sw: 0.65 })).join('');

  // Step 1: Rolling neutrophil (top-left).
  const n1 = `<circle cx="46" cy="58" r="17" fill="${s.radial([[0, '#f4effc'], [0.6, '#d6caee'], [1, '#a694cc']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#6c569e" stroke-width="1.3"/>`
    + lobes([[39, 55], [47, 50], [53, 60]])
    + `<path d="M40 34A16 16 0 0 1 60 40" fill="none" stroke="${dark ? '#f0b868' : '#c87c24'}" stroke-width="2.2" stroke-linecap="round"/>`
    + arrowHead(62, 42, 8, 8, dark ? '#f0b868' : '#c87c24', 5.5);

  // Step 2: Firm adhesion (middle, flattened against endothelium with integrin pegs).
  const n2 = `<ellipse cx="112" cy="68" rx="19" ry="14" fill="${s.radial([[0, '#f4effc'], [0.6, '#d6caee'], [1, '#a694cc']], { cx: 0.35, cy: 0.3, r: 0.8 })}" stroke="#6c569e" stroke-width="1.3"/>`
    + lobes([[104, 67], [112, 62], [120, 69]])
    + `<path d="M104 80V85M112 81V85M120 80V85" stroke="#d8584a" stroke-width="2.4" stroke-linecap="round"/>`;

  // Step 3: Diapedesis (hourglass neutrophil squeezing through endothelial gap into tissue).
  const n3 = `<path d="M164 68C164 56 186 56 186 68C186 78 180 86 180 94C180 104 190 112 190 124C190 138 160 138 160 124C160 112 170 104 170 94C170 86 164 78 164 68Z" fill="${s.radial([[0, '#f4effc'], [0.6, '#d6caee'], [1, '#a694cc']], { cx: 0.35, cy: 0.3, r: 0.82 })}" stroke="#6c569e" stroke-width="1.35"/>`
    + lobes([[173, 72], [175, 118], [182, 126]])
    + `<path d="M175 138C178 148 188 152 198 152" fill="none" stroke="${dark ? '#7fd4c4' : '#2a8578'}" stroke-width="2.4" stroke-linecap="round"/>`
    + arrowHead(203, 152, 1, 0, dark ? '#7fd4c4' : '#2a8578', 6);

  const lbls = txt(46, 118, '1. Rolling', ink, 9.5)
    + txt(112, 118, '2. Adhesion', ink, 9.5)
    + txt(132, 164, '3. Diapedesis', ink, 10)
    + txt(224, 134, 'Bacteria', dark ? '#82d68c' : '#2e7638', 9);

  return art(264, 188, s, `${lumen}${tissue}${endo}${n1}${n2}${n3}${lbls}`);
}

export const SOFT_COURSE_PHYS = {
  'osmosis-tonicity': osmosisTonicity,
  'resting-membrane-potential': restingMembranePotential,
  'secondary-active-transport': secondaryActiveTransport,
  'cell-junctions': cellJunctions,
  'cross-bridge-cycle': crossBridgeCycle,
  'length-tension-curve': lengthTensionCurve,
  'saltatory-conduction': saltatoryConduction,
  'synaptic-summation': synapticSummation,
  'brain-lobes': brainLobes,
  'hpa-axis': hpaAxis,
  'glucose-homeostasis': glucoseHomeostasis,
  'steroid-vs-peptide-hormone': steroidVsPeptideHormone,
  'venous-valve': venousValve,
  'respiratory-membrane': respiratoryMembrane,
  'co2-transport-rbc': co2TransportRbc,
  'leukocyte-diapedesis': leukocyteDiapedesis,
};
