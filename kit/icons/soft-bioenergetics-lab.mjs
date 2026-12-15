/**
 * kit/icons/soft-bioenergetics-lab.mjs
 * Softly shaded upgrades for core bioenergetics, membrane, and laboratory method icons:
 * tca-cycle, crista, lipid-bilayer, mtdna, proton-leak, electron-leak, microscope, centrifuge,
 * pipette, syringe, flask, cell-culture, western-blot, and pcr-gel.
 * Plain paths, clipPaths and gradients only (PowerPoint/Illustrator safe).
 */
import { tube, studio, lighter, darker, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const isDark = (t) => Boolean(t?.line) && parseInt(t.line.slice(1, 3), 16) > 128;

/** 1. TCA (Krebs) cycle: circular metabolic ring with Acetyl-CoA entry and NADH, FADH2, ATP, CO2 output nodes. */
export function tcaCycle(t = {}) {
  const s = studio('tca');
  const dark = isDark(t);
  const cx = 120; const cy = 126; const R = 64;

  // Four clockwise shaded cycle arc segments.
  const arc = (a1, a2, col) => {
    const r1 = (a1 * Math.PI) / 180; const r2 = (a2 * Math.PI) / 180;
    const x1 = cx + R * Math.cos(r1); const y1 = cy + R * Math.sin(r1);
    const x2 = cx + R * Math.cos(r2); const y2 = cy + R * Math.sin(r2);
    const tx = -Math.sin(r2); const ty = Math.cos(r2);
    const hx = x2 - tx * 11; const hy = y2 - ty * 11;
    return `<path d="M${f1(x1)} ${f1(y1)}A${R} ${R} 0 0 1 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${col}" stroke-width="6.2" stroke-linecap="round"/>`
      + `<path d="M${f1(x2 + tx * 3)} ${f1(y2 + ty * 3)}L${f1(hx - ty * 6.5)} ${f1(hy + tx * 6.5)}L${f1(hx + ty * 6.5)} ${f1(hy - tx * 6.5)}Z" fill="${col}"/>`;
  };
  const ring = arc(-72, 0, '#e5a644') + arc(18, 90, '#52a396') + arc(108, 180, '#5a8cc4') + arc(198, 270, '#8d79c4');

  // Acetyl-CoA entry arrow descending cleanly into the top of the cycle.
  const entry = `<path d="M120 26V56M113 48L120 57L127 48" fill="none" stroke="#df7658" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`
    + s.ball(120, 22, 36, 15, '#df7658', { sw: 1.2, shine: 0.5 })
    + `<text x="120" y="26" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">Acetyl-CoA</text>`;

  // Output cofactor spheres arranged around the outer perimeter.
  const badge = (x, y, col, txt) => s.ball(x, y, 24, 15, col, { sw: 1.1, shine: 0.52 })
    + `<text x="${x}" y="${y + 4}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10" font-weight="700" fill="#ffffff">${txt}</text>`;
  const outs = badge(204, 108, '#4f86bd', 'NADH') + badge(192, 184, '#5ca878', 'FADH₂') + badge(48, 184, '#e5a644', 'GTP/ATP') + badge(36, 108, '#7b8c9c', '2 CO₂');
  const center = `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="18" font-weight="700" fill="${dark ? '#e6eef6' : '#2d3a48'}">TCA</text>`;

  return art(244, 224, s, `${ring}${entry}${outs}${center}`);
}

/** 2. Mitochondrial crista: curved inner membrane hairpin lined with softly shaded ATP synthase dimers at the tip & sides. */
export function crista() {
  const s = studio('crs');
  // Smooth inner mitochondrial membrane invagination U-hairpin.
  const memPts = [[16, 198], [62, 198], [76, 186], [76, 86], [88, 52], [120, 42], [152, 52], [164, 86], [164, 186], [178, 198], [224, 198]];
  const mem = tube(memPts, 20, '#df8b52', { layers: 7, edge: 1.2, shade: 0.28, shine: 0.52, cap: false });
  // Soft pale-amber matrix fill inside the crista loop.
  const lumen = `<path d="M84 202V86C84 56 100 46 120 46C140 46 156 56 156 86V202Z" fill="${s.radial([[0, '#fdf0c8'], [0.7, '#f2d38a'], [1, '#dfaf5e']], { cx: 0.5, cy: 0.45, r: 0.72 })}" opacity="0.45"/>`;

  // Sculpted ATP synthase F0/F1 stalks & catalytic heads perched around the curved crista rim!
  const atpS = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">`
    + `<rect x="-4.5" y="-18" width="9" height="16" rx="3" fill="${s.linear([[0, '#a6c6e8'], [0.5, '#598ec4'], [1, '#366292']], [0, 0, 1, 0])}" stroke="#2b4f78" stroke-width="0.9"/>`
    + s.ball(0, -24, 11.5, 9.5, '#598ec4', { sw: 1.0, shine: 0.55 })
    + '</g>';
  const synthases = atpS(120, 38, 0) + atpS(86, 54, -44) + atpS(154, 54, 44) + atpS(72, 102, -90) + atpS(168, 102, 90);
  // Embedded respiratory chain complex beads along the straight crista walls.
  const etc = [[76, 140], [76, 166], [164, 140], [164, 166]].map(([x, y], i) =>
    s.ball(x, y, 12, 9.5, i % 2 ? '#8d79c4' : '#58a89a', { sw: 1.0, shine: 0.5 })).join('');

  return art(240, 224, s, `${lumen}${synthases}${mem}${etc}`);
}

/** 3. Phospholipid bilayer: glossy dual-leaflet membrane with spherical polar heads and wavy hydrophobic acyl tails. */
export function lipidBilayer() {
  const s = studio('lbl');
  // Subtle warm hydrophobic interior sheen.
  const core = `<rect x="14" y="56" width="212" height="84" rx="14" fill="${s.linear([[0, '#f8eed6', 0.55], [0.5, '#f2e0b6', 0.45], [1, '#f8eed6', 0.55]], [0, 0, 0, 1])}"/>`;
  let tails = ''; let heads = '';
  for (let i = 0; i < 11; i += 1) {
    const x = 25 + i * 19;
    const wave = (i % 2 ? 2.5 : -2.5);
    // Upper and lower paired hydrocarbon tails curving gently toward the midplane.
    tails += `<path d="M${x - 3.6} 56Q${x - 5.5 + wave} 76 ${x - 3.2} 94M${x + 3.6} 56Q${x + 1.5 - wave} 76 ${x + 3.8} 94" fill="none" stroke="#c8a862" stroke-width="2.4" stroke-linecap="round"/>`
      + `<path d="M${x - 3.6} 140Q${x - 5.5 - wave} 120 ${x - 3.2} 102M${x + 3.6} 140Q${x + 1.5 + wave} 120 ${x + 3.8} 102" fill="none" stroke="#c8a862" stroke-width="2.4" stroke-linecap="round"/>`;
    const col = i === 3 || i === 8 ? '#6ea8bc' : '#e6a652';
    heads += s.ball(x, 52, 8.8, 8.8, col, { sw: 1.05, shine: 0.62, shade: 0.24 })
      + s.ball(x, 144, 8.8, 8.8, col, { sw: 1.05, shine: 0.62, shade: 0.24 });
  }
  return art(240, 196, s, `${core}${tails}${heads}`);
}

/** 4. Mitochondrial DNA (mtDNA): double-stranded circular genome ring with color-coded OXPHOS gene arcs. */
export function mtDNA(t = {}) {
  const s = studio('mtdn');
  const dark = isDark(t);
  const cx = 120; const cy = 120;
  // Concentric softly shaded circular H-strand and L-strand backbone rings.
  const back = `<circle cx="${cx}" cy="${cy}" r="80" fill="none" stroke="#7d8f9f" stroke-width="14" opacity="0.28"/>`
    + `<circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="${dark ? '#9ab0c4' : '#586b7d'}" stroke-width="3.0"/>`
    + `<circle cx="${cx}" cy="${cy}" r="74" fill="none" stroke="${dark ? '#9ab0c4' : '#586b7d'}" stroke-width="3.0"/>`;

  // Color-coded gene arc segments (Complex I, III, IV, V, rRNA, D-loop).
  const seg = (a1, a2, col) => {
    const r1 = (a1 * Math.PI) / 180; const r2 = (a2 * Math.PI) / 180;
    const x1 = cx + 80 * Math.cos(r1); const y1 = cy + 80 * Math.sin(r1);
    const x2 = cx + 80 * Math.cos(r2); const y2 = cy + 80 * Math.sin(r2);
    return `<path d="M${f1(x1)} ${f1(y1)}A80 80 0 0 1 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="butt"/>`;
  };
  const arcs = seg(-110, -56, '#df685c') + seg(-46, 26, '#588ec4') + seg(36, 98, '#58a89a') + seg(108, 168, '#8d79c4') + seg(178, 238, '#e5aa46');
  const lbl = `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="700" fill="${dark ? '#e6eef6' : '#2d3a48'}">mtDNA</text>`
    + `<text x="${cx}" y="${cy + 24}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="${dark ? '#9ab0c4' : '#657482'}">16.6 kb</text>`;

  return art(240, 240, s, `${back}${arcs}${lbl}`);
}

/** 5. Proton leak: H+ spheres slipping back across the inner mitochondrial membrane with warm thermal heat-dissipation waves. */
export function protonLeak() {
  const s = studio('plk');
  let mem = '';
  for (let i = 0; i < 12; i += 1) {
    const x = 18 + i * 18.5;
    if (x > 96 && x < 144) continue;
    for (const sign of [-1, 1]) {
      const hy = 112 + sign * 20;
      mem += `<path d="M${f1(x - 2.6)} ${f1(hy - sign * 5)}V${f1(112 + sign * 2.5)}M${f1(x + 2.6)} ${f1(hy - sign * 5)}V${f1(112 + sign * 2.5)}" stroke="#b89f78" stroke-width="1.8" stroke-linecap="round"/>`
        + s.ball(x, hy, 6.2, 6.2, '#e2c598', { sw: 0.85, shine: 0.55 });
    }
  }
  // Subtle uncoupling protein / leak channel pore + dashed H+ flow down into matrix!
  const pore = `<rect x="98" y="84" width="16" height="56" rx="7" fill="${s.linear([[0, '#f5ba9c'], [0.5, '#d97b54'], [1, '#9e4c30']], [0, 0, 1, 0])}" stroke="#7c3a24" stroke-width="1.2"/>`
    + `<rect x="126" y="84" width="16" height="56" rx="7" fill="${s.linear([[0, '#f5ba9c'], [0.5, '#d97b54'], [1, '#9e4c30']], [0, 0, 1, 0])}" stroke="#7c3a24" stroke-width="1.2"/>`;
  const arrow = `<path d="M120 46V168M112 158L120 170L128 158" fill="none" stroke="#4f86bd" stroke-width="3.6" stroke-dasharray="6 4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hBall = (x, y) => s.ball(x, y, 12.5, 12.5, '#4f86bd', { sw: 1.0, shine: 0.6 })
    + `<text x="${x}" y="${y + 4}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">H⁺</text>`;
  const protons = hBall(74, 42) + hBall(120, 32) + hBall(166, 42) + hBall(120, 192);
  // Warm orange-coral heat waves dissipating from the proton leak!
  const heat = [166, 182, 198].map((x) => `<path d="M${x} 188C${x - 7} 174 ${x + 7} 166 ${x} 152" fill="none" stroke="#e57c44" stroke-width="3.0" stroke-linecap="round" opacity="0.82"/>`).join('');

  return art(240, 220, s, `${mem}${pore}${arrow}${protons}${heat}`);
}

/** 6. Electron leak to oxygen (ROS): diverted electron hitting O2 to generate a glowing coral superoxide (O2.-) radical burst. */
export function electronLeak() {
  const s = studio('elk');
  // Membrane strip + ETC complex donating an errant electron.
  const complex = `<rect x="26" y="42" width="76" height="86" rx="22" fill="${s.radial([[0, '#b8b0e2'], [0.5, '#7e72b8'], [1, '#54488c']], { cx: 0.35, cy: 0.3, r: 0.80 })}" stroke="#443875" stroke-width="1.45"/>`;
  // Leaking golden electron arcing cleanly toward an oxygen molecule -> superoxide burst!
  const leakPath = `<path d="M98 78C136 74 156 102 164 134M156 126L165 136L171 124" fill="none" stroke="#e59e36" stroke-width="3.8" stroke-dasharray="6 4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eBall = s.ball(130, 82, 13, 13, '#f0bc46', { sw: 1.1, shine: 0.65 })
    + `<text x="130" y="86" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" fill="#5e3e0c">e⁻</text>`;

  // Glowing coral-amber ROS starburst behind the superoxide dimer (O2•-).
  const burstD = 'M172 106L180 128L202 120L190 142L214 154L190 164L202 186L180 178L172 200L164 178L142 186L154 164L130 154L154 142L142 120L164 128Z';
  const burst = `<path d="${burstD}" fill="${s.radial([[0, '#fff5cc', 0.95], [0.55, '#f29c46', 0.65], [1, '#d64b46', 0]], { cx: 0.5, cy: 0.5, r: 0.52 })}"/>`;
  const o2 = s.ball(160, 154, 18, 18, '#df5c4c', { sw: 1.25, shine: 0.55 }) + s.ball(184, 154, 18, 18, '#df5c4c', { sw: 1.25, shine: 0.55 })
    + `<text x="172" y="159" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" fill="#ffffff">O₂•⁻</text>`;

  return art(236, 214, s, `${complex}${burst}${leakPath}${eBall}${o2}`);
}

/** 7. Laboratory light microscope: eyepiece, angled arm, rotating nosepiece, objectives, stage with slide, and warm illuminator. */
export function microscope() {
  const s = studio('mic');
  const bodyGrad = s.linear([[0, '#eef3f7'], [0.45, '#cfd8e0'], [1, '#98a6b3']], [0, 0, 1, 0]);
  const darkGrad = s.linear([[0, '#6a7885'], [0.5, '#4c5864'], [1, '#323b44']], [0, 0, 1, 0]);

  // Curved structural microscope arm & heavy base.
  const arm = `<path d="M132 76C174 80 186 120 182 162C180 180 172 194 164 202H134C148 184 156 164 156 142C156 116 144 100 124 98Z" fill="${bodyGrad}" stroke="#606e7a" stroke-width="1.45" stroke-linejoin="round"/>`;
  const base = `<rect x="44" y="198" width="144" height="22" rx="9" fill="${darkGrad}" stroke="#283038" stroke-width="1.4"/>`
    + `<rect x="78" y="182" width="44" height="18" rx="5" fill="${bodyGrad}" stroke="#606e7a" stroke-width="1.2"/>`;
  // Warm golden condenser light beam illuminating the slide from underneath.
  const beam = `<path d="M88 182H112L106 154H94Z" fill="${s.linear([[0, '#ffe88a', 0.12], [1, '#f6c84e', 0.65]], [0, 0, 0, 1])}"/>`;

  // Optical tube + eyepiece + rotating turret nosepiece + objective lenses.
  const optics = `<g transform="translate(106 72) rotate(18)">`
    + `<rect x="-12" y="-56" width="24" height="18" rx="4" fill="${darkGrad}" stroke="#283038" stroke-width="1.2"/>`
    + `<rect x="-15" y="-40" width="30" height="72" rx="6" fill="${bodyGrad}" stroke="#606e7a" stroke-width="1.35"/>`
    + `<ellipse cx="0" cy="36" rx="22" ry="8" fill="${darkGrad}" stroke="#283038" stroke-width="1.2"/>`
    + `<rect x="-6" y="40" width="12" height="24" rx="3" fill="${s.linear([[0, '#f5d278'], [0.5, '#d6a43c'], [1, '#a67a24']], [0, 0, 1, 0])}" stroke="#7c5a18" stroke-width="1.1"/>`
    + `<rect x="10" y="36" width="10" height="18" rx="3" transform="rotate(-24 15 40)" fill="${bodyGrad}" stroke="#606e7a" stroke-width="1.0"/>`
    + '</g>';

  // Stage with glass specimen slide & rosy tissue section + focus knob on arm.
  const stage = `<rect x="52" y="148" width="104" height="10" rx="4" fill="${darkGrad}" stroke="#283038" stroke-width="1.2"/>`
    + `<rect x="68" y="142" width="64" height="6" rx="2" fill="#d8eef9" stroke="#7da3bd" stroke-width="0.9"/>`
    + `<rect x="92" y="141" width="16" height="5" rx="1.5" fill="#d96b64"/>`;
  const knob = s.ball(164, 152, 14, 14, '#7d8c9a', { sw: 1.2, shine: 0.55 }) + s.ball(164, 152, 6, 6, '#cfd8e0', { sw: 0.9 });

  return art(232, 232, s, `${beam}${arm}${base}${stage}${optics}${knob}`);
}

/** 8. Benchtop microcentrifuge: curved domed lid, recessed angled rotor with colored microtubes, and crisp digital front panel. */
export function centrifuge() {
  const s = studio('cen');
  const bodyGrad = s.linear([[0, '#eef3f7'], [0.45, '#ccd5de'], [1, '#98a6b3']], [0, 0, 0, 1]);
  // Domed translucent-sheen lid lifted slightly open above the rotor bowl.
  const lid = `<path d="M28 84C36 28 76 16 120 16C164 16 204 28 212 84Z" fill="${s.radial([[0, '#ffffff'], [0.55, '#dde6ee'], [1, '#aab8c5']], { cx: 0.36, cy: 0.25, r: 0.80 })}" stroke="#6b7b8a" stroke-width="1.45"/>`;
  // Main rounded centrifuge chassis & rubber feet.
  const feet = `<rect x="34" y="198" width="26" height="12" rx="4" fill="#4c5864"/><rect x="180" y="198" width="26" height="12" rx="4" fill="#4c5864"/>`;
  const body = `<path d="M24 88C24 72 42 64 120 64C198 64 216 72 216 88V184C216 196 206 204 192 204H48C34 204 24 196 24 184Z" fill="${bodyGrad}" stroke="#637280" stroke-width="1.5"/>`;

  // Recessed dark rotor chamber with central spindle and 6 angled sample tubes.
  const bowl = `<ellipse cx="120" cy="96" rx="76" ry="26" fill="${s.radial([[0, '#44505c'], [0.7, '#5a6875'], [1, '#7e8c99']], { cx: 0.5, cy: 0.5, r: 0.55 })}" stroke="#485460" stroke-width="1.4"/>`;
  const hub = s.ball(120, 96, 16, 8, '#c5cfd8', { sw: 1.0, shine: 0.65 });
  const tubes = [[70, 94], [86, 82], [154, 82], [170, 94], [90, 108], [150, 108]].map(([x, y], i) =>
    s.ball(x, y, 8.5, 4.8, i % 2 ? '#e2746a' : '#58a89a', { sw: 0.85, shine: 0.55 })).join('');

  // Sleek front control panel: dark LCD screen + start/stop buttons.
  const screen = `<rect x="48" y="142" width="76" height="34" rx="7" fill="#23303b" stroke="#4d5b68" stroke-width="1.2"/>`
    + `<path d="M58 159H114" stroke="#85e0c4" stroke-width="3.6" stroke-linecap="round" opacity="0.85"/>`;
  const btns = s.ball(154, 159, 10, 10, '#58a878', { sw: 1.0, shine: 0.55 }) + s.ball(182, 159, 10, 10, '#d95850', { sw: 1.0, shine: 0.55 });

  return art(240, 222, s, `${feet}${lid}${body}${bowl}${tubes}${hub}${screen}${btns}`);
}

/** 9. Laboratory micropipette: ergonomic grip, plunger, volume window, tip ejector, and translucent tip with hanging liquid drop. */
export function pipette() {
  const s = studio('pip');
  const gripGrad = s.linear([[0, '#85b2de'], [0.4, '#4e82b8'], [1, '#325a87']], [0, 0, 1, 0]);
  const shaftGrad = s.linear([[0, '#f4f8fb'], [0.45, '#d5dee6'], [1, '#9eaab6']], [0, 0, 1, 0]);
  const tipGrad = s.linear([[0, '#eef7fc', 0.88], [0.5, '#c8e4f5', 0.72], [1, '#98c4e0', 0.85]], [0, 0, 1, 0]);

  const draw = `<g transform="translate(120 120) rotate(36)">`
    // Plunger button & stem
    + `<rect x="-11" y="-114" width="22" height="10" rx="4" fill="${s.linear([[0, '#fae08a'], [1, '#d69c36']], [0, 0, 1, 0])}" stroke="#8c641c" stroke-width="1.2"/>`
    + `<rect x="-5" y="-104" width="10" height="18" fill="${shaftGrad}" stroke="#6c7b8a" stroke-width="1.1"/>`
    // Finger hook & ergonomic blue handle
    + `<path d="M-16 -86H24C30 -86 30 -76 22 -76H16V-10C16 2 12 10 8 16H-8C-12 10 -16 2 -16 -10Z" fill="${gripGrad}" stroke="#2b4c73" stroke-width="1.35" stroke-linejoin="round"/>`
    + `<rect x="-7" y="-66" width="14" height="28" rx="3" fill="#ffffff" stroke="#3c6490" stroke-width="1.0"/>`
    + `<path d="M-4 -57H4M-4 -51H4M-4 -45H4" stroke="#4a5866" stroke-width="1.5"/>`
    // Lower white shaft + tip ejector sleeve
    + `<path d="M-8 16H8L6 62H-6Z" fill="${shaftGrad}" stroke="#6c7b8a" stroke-width="1.2"/>`
    // Translucent pipette tip containing sky-blue reagent + droplet at apex!
    + `<path d="M-6 62H6L1.5 106H-1.5Z" fill="${tipGrad}" stroke="#6894b0" stroke-width="1.15" stroke-linejoin="round"/>`
    + `<path d="M-4 78H4L1.5 104H-1.5Z" fill="#5da6d6" opacity="0.82"/>`
    + `<path d="M0 110C4 116 5.5 120 5.5 123A5.5 5.5 0 0 1 -5.5 123C-5.5 120 -4 116 0 110Z" fill="${s.dome('#6cb4e2', { shine: 0.65 })}" stroke="#3e78a0" stroke-width="0.9"/>`
    + '</g>';

  return art(240, 240, s, draw);
}

/** 10. Medical / lab syringe: translucent graduated barrel, teal liquid column, steel plunger, and beveled needle. */
export function syringe() {
  const s = studio('syr');
  const glassGrad = s.linear([[0, '#f4f9fc', 0.86], [0.35, '#ffffff', 0.92], [0.75, '#d4e2ec', 0.78], [1, '#b5c8d6', 0.86]], [0, 0, 1, 0]);
  const steelGrad = s.linear([[0, '#eef3f7'], [0.45, '#c2ccd6'], [1, '#8593a0']], [0, 0, 1, 0]);

  const draw = `<g transform="translate(120 120) rotate(42)">`
    // Plunger thumb flange & rod
    + `<rect x="-20" y="-110" width="40" height="8" rx="4" fill="${steelGrad}" stroke="#5c6a78" stroke-width="1.2"/>`
    + `<rect x="-6" y="-102" width="12" height="58" fill="${steelGrad}" stroke="#5c6a78" stroke-width="1.1"/>`
    // Barrel finger flange & graduated glass/plastic cylinder
    + `<rect x="-26" y="-54" width="52" height="8" rx="3" fill="${steelGrad}" stroke="#5c6a78" stroke-width="1.2"/>`
    + `<rect x="-17" y="-46" width="34" height="94" rx="4" fill="${glassGrad}" stroke="#6c8294" stroke-width="1.35"/>`
    // Teal fluid column & dark rubber plunger stopper
    + `<rect x="-15" y="-6" width="30" height="52" rx="2" fill="${s.linear([[0, '#8dd4c8'], [0.45, '#52a396'], [1, '#34756a']], [0, 0, 1, 0])}" opacity="0.88"/>`
    + `<rect x="-15.5" y="-16" width="31" height="11" rx="2.5" fill="#465460" stroke="#28323b" stroke-width="1.0"/>`
    // Crisp graduation tick marks
    + [-32, -18, -4, 10, 24, 38].map((y, i) => `<path d="M-16 ${y}H${i % 2 ? -5 : -9}" stroke="#586a7a" stroke-width="1.4"/>`).join('')
    // Luer hub & sharp beveled stainless steel needle
    + `<path d="M-8 48H8L5 64H-5Z" fill="${s.linear([[0, '#78a8d6'], [1, '#4472a3']], [0, 0, 1, 0])}" stroke="#2f547a" stroke-width="1.1"/>`
    + `<path d="M-2.2 64H2.2V114L-2.2 106Z" fill="${steelGrad}" stroke="#5c6a78" stroke-width="0.95"/>`
    + '</g>';

  return art(240, 240, s, draw);
}

/** 11. Erlenmeyer flask: glossy glass conical flask with swirling teal reagent solution, meniscus, and rising bubbles. */
export function flask() {
  const s = studio('flk');
  // Conical glass silhouette with flared neck lip.
  const glassD = 'M92 22H148C152 22 152 34 146 36H140V84L198 188C206 204 196 220 176 220H64C44 220 34 204 42 188L100 84V36H94C88 34 88 22 92 22Z';
  const liquidD = 'M72 134H168L196 186C203 200 194 216 176 216H64C46 216 37 200 44 186Z';

  const glass = `<path d="${glassD}" fill="${s.linear([[0, '#eef7fc', 0.72], [0.45, '#ffffff', 0.58], [1, '#b8d6e8', 0.74]], [0, 0, 1, 0])}" stroke="#6c8fa6" stroke-width="1.6" stroke-linejoin="round"/>`;
  const liquid = `<path d="${liquidD}" fill="${s.linear([[0, '#7fd0c2'], [0.45, '#4aa396'], [1, '#2f7268']], [0, 0, 1, 1])}" stroke="#2d6d64" stroke-width="1.1"/>`
    + `<ellipse cx="120" cy="134" rx="48" ry="7.5" fill="#a8e2d6" stroke="#3c8a7e" stroke-width="1.0"/>`;
  const bubbles = [[98, 174, 5.5], [132, 186, 7.2], [116, 156, 4.5], [148, 162, 4.8], [126, 114, 4.2], [112, 92, 3.6]].map(([x, y, r]) =>
    s.ball(x, y, r, r, '#d6f5ee', { sw: 0.75, shine: 0.75 })).join('');
  // Crisp curved glass specular reflection along left flank + volume graduation ticks.
  const sheen = `<path d="M106 42V86L56 184" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" opacity="0.65"/>`
    + [154, 174, 194].map((y, i) => `<path d="M156 ${y}H${166 + i * 4}" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>`).join('');

  return art(240, 236, s, `${glass}${liquid}${bubbles}${sheen}`);
}

/** 12. Cell culture dish: angled 3D translucent Petri dish with rosy culture medium and adherent polygonal cells. */
export function cellCulture() {
  const s = studio('ccu');
  const cx = 120; const cy = 126; const rx = 98; const ry = 54;
  // Base cylindrical glass rim & warm pink-rose DMEM culture medium.
  const baseWall = `<path d="M${cx - rx} ${cy - 12}V${cy + 16}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy + 16}V${cy - 12}Z" fill="${s.linear([[0, '#c2d8e8', 0.8], [0.35, '#eef6fb', 0.85], [1, '#9ab8cc', 0.8]], [0, 0, 1, 0])}" stroke="#6c8ea6" stroke-width="1.45"/>`;
  const medium = `<ellipse cx="${cx}" cy="${cy + 6}" rx="${rx - 6}" ry="${ry - 5}" fill="${s.radial([[0, '#fae0dc'], [0.65, '#eba8a2'], [1, '#d27c7a']], { cx: 0.42, cy: 0.36, r: 0.75 })}" stroke="#b56868" stroke-width="1.1"/>`;

  // Adherent softly shaded cultured cells with purple nuclei growing across the dish floor.
  const cells = [[76, 122, -16], [120, 114, 12], [164, 124, -8], [94, 146, 22], [146, 148, -18], [116, 134, 4]].map(([x, y, rot]) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})">`
    + `<ellipse rx="17" ry="9" fill="${s.dome('#d88088', { shine: 0.45, shade: 0.22 })}" stroke="#8a3e48" stroke-width="0.9"/>`
    + s.ball(0, 0, 5.5, 3.6, '#6857a0', { sw: 0.6, shine: 0.5 })
    + '</g>').join('');

  // Translucent tilted glass top rim with crisp specular arc.
  const topRim = `<ellipse cx="${cx}" cy="${cy - 12}" rx="${rx}" ry="${ry}" fill="${s.radial([[0, '#ffffff', 0.32], [0.7, '#d8eef9', 0.14], [1, '#a6cde2', 0.28]], { cx: 0.36, cy: 0.3, r: 0.75 })}" stroke="#6c8fa6" stroke-width="1.5"/>`
    + `<path d="M46 108C68 86 112 78 156 84" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" opacity="0.62"/>`;

  return art(240, 212, s, `${baseWall}${medium}${cells}${topRim}`);
}

/** 13. Western blot: softly shaded nitrocellulose membrane card with color molecular weight ladder and crisp immunoblot bands. */
export function westernBlot() {
  const s = studio('wbl');
  // Subtle rounded white/pearl blot membrane card.
  const mem = `<rect x="14" y="24" width="212" height="164" rx="12" fill="${s.linear([[0, '#ffffff'], [0.65, '#f2f4f7'], [1, '#e1e6ec']], [0, 0, 0, 1])}" stroke="#95a3b0" stroke-width="1.5"/>`;

  // Pre-stained molecular weight ladder on left lane (blue, red, green marker bands).
  const ladder = [[48, '#558ac4'], [72, '#558ac4'], [96, '#d45650'], [122, '#558ac4'], [148, '#58a878'], [168, '#558ac4']].map(([y, col]) =>
    `<rect x="28" y="${y}" width="18" height="6.5" rx="3" fill="${col}" opacity="0.85"/>`).join('');

  // Soft-edged dark immunoblot protein bands across 4 experimental lanes (target protein row + housekeeping loading control row).
  const band = (x, y, h, op) =>
    `<rect x="${x - 14}" y="${y - h / 2}" width="28" height="${h}" rx="${f1(h / 2)}" fill="#2f3942" fill-opacity="${op}"/>`
    + `<rect x="${x - 11}" y="${y - h * 0.28}" width="22" height="${f1(h * 0.56)}" rx="${f1(h * 0.28)}" fill="#1a2128" fill-opacity="${f1(op * 0.85)}"/>`;

  const lanes = [78, 118, 158, 198];
  const target = [0.35, 0.52, 0.92, 0.86].map((op, i) => band(lanes[i], 76, 8 + op * 5, op)).join('');
  const mid = [0.75, 0.70, 0.34, 0.28].map((op, i) => band(lanes[i], 116, 7 + op * 4, op)).join('');
  const loading = [0.85, 0.88, 0.86, 0.84].map((op, i) => band(lanes[i], 156, 11, op)).join('');

  return art(240, 212, s, `${mem}${ladder}${target}${mid}${loading}`);
}

/** 14. PCR agarose gel: dark UV transilluminator slab with glowing cyan DNA ladder and crisp fluorescent amplicon bands. */
export function pcrGel() {
  const s = studio('pcr');
  // Deep slate-navy UV gel slab with subtle glowing interior frame.
  const slab = `<rect x="14" y="20" width="212" height="176" rx="12" fill="${s.linear([[0, '#2a3542'], [0.55, '#1b232d'], [1, '#121820']], [0, 0, 0, 1])}" stroke="#4e5d6d" stroke-width="1.6"/>`;
  // Sample loading wells along top edge.
  const xs = [40, 80, 120, 160, 200];
  const wells = xs.map((x) => `<rect x="${x - 12}" y="30" width="24" height="8" rx="2.5" fill="#0d1218" stroke="#455464" stroke-width="0.9"/>`).join('');

  // Glowing cyan/mint UV-illuminated DNA band helper (soft halo + bright core).
  const glowBand = (x, y, w = 24, h = 6, op = 0.92) =>
    `<rect x="${x - w / 2 - 2}" y="${y - h / 2 - 2}" width="${w + 4}" height="${h + 4}" rx="5" fill="#5ce0cf" fill-opacity="${f1(op * 0.28)}"/>`
    + `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" fill="#9cf5e8" fill-opacity="${op}"/>`;

  // Left lane DNA ladder + 4 PCR genotyping sample lanes (WT, Het, KO, Control).
  const ladder = [56, 74, 94, 116, 138, 160, 178].map((y, i) => glowBand(40, y, 22, i === 2 ? 7 : 5, 0.85)).join('');
  const samples = glowBand(80, 96, 24, 7.5, 0.95)
    + glowBand(120, 96, 24, 6.5, 0.82) + glowBand(120, 140, 24, 6.5, 0.82)
    + glowBand(160, 140, 24, 7.5, 0.95)
    + glowBand(200, 96, 24, 7.0, 0.90) + glowBand(200, 162, 20, 4.5, 0.45);

  return art(240, 216, s, `${slab}${wells}${ladder}${samples}`);
}

export const SOFT_BIO_LAB = {
  'tca-cycle': tcaCycle,
  crista,
  'lipid-bilayer': lipidBilayer,
  mtdna: mtDNA,
  'proton-leak': protonLeak,
  'electron-leak': electronLeak,
  microscope,
  centrifuge,
  pipette,
  syringe,
  flask,
  'cell-culture': cellCulture,
  'western-blot': westernBlot,
  'pcr-gel': pcrGel,
};
