/**
 * kit/icons/soft-organs.mjs
 * Softly shaded kidneys cut open (normal, scarred, after nephrectomy), podocyte, muscle bundle, upper arm and mice.
 * Original drawings; anatomy is simplified and not to scale.
 */
import { skinParts, handBack } from './soft-profile.mjs';
import { wearable } from './soft-studies.mjs';
import { tube, tree, smooth, spline, studio, lighter, darker, mix, art, form } from './soft.mjs';

const rad = (d) => (d * Math.PI) / 180;
const f1 = (v) => Number(v.toFixed(1));

/** Kidney cut lengthwise, hilum on the right: cortex, renal columns, pyramids, calyces, pelvis, ureter and vessels. */
const HEALTHY = { cortex: '#ea8f86', medulla: '#c4474c', pelvis: '#e9cf9c', artery: '#d23f3b', vein: '#3f68ac', rim: 17, half: 14.2, vessel: 1 };
const SCARRED = { cortex: '#cdb199', medulla: '#a06e58', pelvis: '#dccba6', artery: '#b4544c', vein: '#5f7597', rim: 11, half: 10.4, vessel: 0.72 };
const OUTLINE = [[104, 8], [138, 14], [162, 36], [170, 70], [160, 98], [141, 114], [134, 130], [141, 146], [160, 162], [169, 190], [160, 222], [134, 246], [102, 252], [64, 240], [34, 208], [18, 166], [14, 122], [22, 78], [42, 38], [70, 15]];
const HUB = [128, 130];
const ANGLES = [-73, -109, -145, 180, 145, 109, 73];
function kidney(id, K, sick) {
  const s = studio(id); let pts = OUTLINE;
  // a scarred kidney is smaller, and dips where whole lobes have been lost
  if (sick) pts = spline(OUTLINE, 9, true).map(([x, y]) => { const a = Math.atan2(y - 130, x - 100); const dip = [[-2.1, 0.13], [2.65, 0.15], [1.75, 0.12]].reduce((t, [c, d]) => t + d * Math.exp(-(((a - c) / 0.24) ** 2)), 0); const hilum = Math.abs(a) < 0.55; const k = (hilum ? 0.86 : 0.82 * (1 - dip) + 0.011 * Math.sin(a * 17)); return [112 + (x - 112) * k, 130 + (y - 130) * k]; });
  const edge = spline(pts, 2, true);
  const reach = (deg) => { const u = [Math.cos(rad(deg)), Math.sin(rad(deg))]; let best = 0; for (const [x, y] of edge) { const dx = x - HUB[0]; const dy = y - HUB[1]; const along = dx * u[0] + dy * u[1]; if (along > 0 && Math.abs(dx * u[1] - dy * u[0]) < 2.2) best = Math.max(best, along); } return best; };
  const at = (deg, r) => [HUB[0] + r * Math.cos(rad(deg)), HUB[1] + r * Math.sin(rad(deg))];
  const d = smooth(pts); const inner = smooth(pts.map(([x, y]) => [112 + (x - 112) * 0.955, 130 + (y - 130) * 0.965]));
  const lobes = ANGLES.map((deg, i) => { const R = reach(deg); const lost = sick && [1, 4].includes(i); const top = R - K.rim - (lost ? 9 : 0); const tip = Math.min(sick ? 38 : 43, top * 0.52); return { deg, R, top, tip, half: K.half * (lost ? 0.66 : 1) * Math.min(1.18, 82 / top + 0.1) }; });
  const pyramid = ({ deg, top, tip, half }) => {
    const shape = smooth([at(deg, tip), at(deg - half * 0.95, tip + (top - tip) * 0.34), at(deg - half * 1.12, tip + (top - tip) * 0.8), at(deg - half * 0.72, top + 1), at(deg, top + 4), at(deg + half * 0.72, top + 1), at(deg + half * 1.12, tip + (top - tip) * 0.8), at(deg + half * 0.95, tip + (top - tip) * 0.34)]);
    const rays = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78].map((k) => { const a = at(deg + half * k * 0.45, tip + 7); const b = at(deg + half * k * 0.98, top - 3); return `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`; }).join('');
    const [cx, cy] = at(deg, (tip + top) / 2);
    return `<path d="${shape}" fill="${s.dome(K.medulla, { shine: 0.34, shade: 0.22 })}" stroke="${darker(K.medulla, 0.42)}" stroke-width="1.3"/><path d="${rays}" stroke="${darker(K.medulla, 0.35)}" stroke-width="0.9" stroke-linecap="round" opacity="0.5"/><path d="${rays}" transform="translate(1.1 0.6)" stroke="${lighter(K.medulla, 0.45)}" stroke-width="0.7" stroke-linecap="round" opacity="0.45"/>`;
  };
  const w = sick ? 0.82 : 1;
  const pelvis = tree([
    [[112, 130, 40 * w], [136, 131, 38 * w], [156, 138, 22 * w], [168, 154, 12.5 * w], [174, 182, 10 * w], [177, 216, 9 * w], [176, 250, 8 * w]],
    ...lobes.map((l) => { const [x, y] = at(l.deg, l.tip * 0.6); const [p, q] = at(l.deg, l.tip + 1); const [u, v] = at(l.deg, l.tip + 6); return [[124, 130, 20 * w], [x, y, 14 * w], [p, q, 15 * w], [u, v, 23 * w]]; }),
  ], K.pelvis, { shine: 0.45, shade: 0.26, edge: 1.2 });
  // vessels enter at the hilum, run up the columns between pyramids and arch over the pyramid bases
  const gaps = lobes.slice(1).map((l, i) => ({ deg: (((lobes[i].deg + 360) % 360) + ((l.deg + 360) % 360)) / 2, top: Math.min(lobes[i].top, l.top), h: Math.min(lobes[i].half, l.half), i }));
  const vessels = (off, trunk, entry, W) => {
    const shift = (p, e = 1) => [p[0] + off * 0.9, p[1] + off * 1.1 * e]; const up = shift([139, 107]); const low = shift([139, 153]); const midUp = shift([114, 117]); const midLow = shift([114, 143]);
    const route = [[up], [up], [midUp], [midLow], [low], [low]];
    return [trunk, ...gaps.map(({ deg, top, i }) => [entry, ...route[i].map((q) => [...q, W * 0.6]), [...at(deg + off, 50), W * 0.46], [...at(deg + off * 0.9, top * 0.78), W * 0.36], [...at(deg + off * 0.8, top - 1), W * 0.3]]),
      ...gaps.flatMap(({ deg, top, h }) => [-1, 1].map((e) => [[...at(deg + off * 0.8, top - 5), W * 0.3], [...at(deg + e * 4.5, top + 3.4), W * 0.24], [...at(deg + e * (4 + h * 0.7), top + 6 + off * 0.5), W * 0.14]]))];
  };
  const v = K.vessel;
  const artery = tree(vessels(-1.7, [[232, 100, 17 * v], [204, 104, 15 * v], [176, 114, 12.5 * v], [156, 121, 9 * v]], [156, 121, 8.500 * v], 7.4 * v), K.artery, { layers: 7, edge: 0.8 });
  const vein = tree(vessels(1.7, [[232, 128, 20 * v], [204, 128, 18 * v], [176, 129, 15 * v], [154, 130, 11 * v]], [154, 130, 10 * v], 8.6 * v), K.vein, { layers: 7, edge: 0.8 });
  const mouth = (y, r, c) => `<ellipse cx="232" cy="${y}" rx="${r * 0.42}" ry="${r}" fill="${darker(c, 0.6)}" stroke="${lighter(c, 0.25)}" stroke-width="1.8"/>`;
  const wedge = ([deg, spread]) => { const R = reach(deg); const p = [at(deg - spread, R + 5), at(deg - spread * 0.42, R - 9), at(deg, R - 19), at(deg + spread * 0.42, R - 9), at(deg + spread, R + 5), at(deg, R + 9)]; return `<path d="${smooth(p)}" fill="${s.radial([[0, '#f7f0e6'], [0.7, '#eadfce'], [1, '#d9c6ae']], { cx: 0.5, cy: 0.5, r: 0.6 })}" stroke="#b79c82" stroke-width="0.8"/>`; };
  const scars = sick ? `<clipPath id="soft-${id}-clip"><path d="${inner}"/></clipPath><g clip-path="url(#soft-${id}-clip)">${[[-112, 12], [147, 11], [109, 12], [-160, 8]].map(wedge).join('')}</g>` + [[-136, 11, 4.6], [124, 10, 4], [-84, 10, 3.6]].map(([deg, inset, r]) => { const [x, y] = at(deg, reach(deg) - inset); return s.ball(x, y, r, r * 0.9, '#b9cdd3', { sw: 0.8 }); }).join('') : '';
  const specks = sick ? edge.filter((_, i) => i % 9 === 4).map(([x, y]) => [112 + (x - 112) * 0.9, 130 + (y - 130) * 0.92]).filter(([x, y]) => x < 150 || Math.abs(y - 130) > 45).map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.5" fill="${darker(K.cortex, 0.3)}" opacity="0.55"/>`).join('') : '';
  const back = `<path d="${d}" transform="translate(6 2)" fill="${s.linear([[0, darker(K.cortex, 0.3)], [1, darker(K.cortex, 0.52)]], [0, 0, 1, 1])}" stroke="${darker(K.cortex, 0.62)}" stroke-width="1.4"/>`;
  const front = `<path d="${d}" fill="${lighter(K.cortex, 0.5)}" stroke="${darker(K.cortex, 0.58)}" stroke-width="1.5"/><path d="${inner}" fill="${s.radial([[0, lighter(K.cortex, 0.32)], [0.55, K.cortex], [1, darker(K.cortex, 0.16)]], { cx: 0.34, cy: 0.26, r: 0.9 })}"/>`;
  return { s, w: 240, h: 260, body: `${back}${front}${specks}${scars}${pelvis.all}${lobes.map(pyramid).join('')}${artery.all}${mouth(100, 8 * v, K.artery)}${vein.all}${mouth(128, 9.6 * v, K.vein)}` };
}
const done = (k) => art(k.w, k.h, k.s, k.body);
export const kidneySection = () => done(kidney('ks', HEALTHY, false));
export const kidneyFibrotic = () => done(kidney('kf', SCARRED, true));
/** One kidney removed (dashed outline), the other left in place. */
export function nephrectomy() {
  const k = kidney('kn', HEALTHY, false); const ghost = smooth(OUTLINE);
  return art(322, 190, k.s, `<g transform="translate(152 4) scale(0.7)">${k.body}</g><g transform="translate(146 4) scale(-0.7 0.7)"><path d="${ghost}" fill="#dfe4e8" fill-opacity="0.35" stroke="#8a97a3" stroke-width="3" stroke-dasharray="9 7"/></g><path d="M58 66L108 124M108 66L58 124" stroke="#c94a44" stroke-width="8" stroke-linecap="round"/>`);
}

/** Podocyte: processes branch into feet that interlock with the feet of a neighbouring cell (paler). */
export function podocyte() {
  const s = studio('po'); const c = '#9d8fd0'; const pale = '#cdbfe6'; const top = (x) => 132 - 13 * (1 - ((x - 140) / 134) ** 2);
  const arch = (o, o2) => { const p = []; for (let x = 6; x <= 274; x += 6.7) p.push([x, top(x) + o]); const q = []; for (let x = 274; x >= 6; x -= 6.7) q.push([x, typeof o2 === 'number' ? o2 : top(x) + o2.d]); return `M${[...p, ...q].map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}Z`; };
  const capillary = `<path d="${arch(8, 214)}" fill="${s.linear([[0, '#f5bdb2'], [0.3, '#e98e83'], [0.8, '#c25a56'], [1, '#9c4450']])}" stroke="#8a3d45" stroke-width="1.3"/>`; const gbm = `<path d="${arch(0, { d: 8 })}" fill="${s.linear([[0, '#f6e7c4'], [1, '#d3b273']])}" stroke="#a1834e" stroke-width="0.9"/>`;
  const endo = Array.from({ length: 15 }, (_, i) => { const x = 17 + i * 17.6; const t = (x - 140) / 134; return `<rect x="${f1(x - 6)}" y="${f1(top(x) + 11)}" width="12" height="5" rx="2.5" fill="#f3b5ab" stroke="#a5525a" stroke-width="0.7" transform="rotate(${f1(t * 11)} ${f1(x)} ${f1(top(x) + 13)})"/>`; }).join('');
  const cells = [[66, 176, -10], [142, 184, 8], [216, 172, -6]].map(([x, y, r]) => s.ball(x, y, 23, 12, '#c93f3d', { rot: r }) + `<ellipse cx="${x}" cy="${y}" rx="11" ry="4.6" fill="#8f2730" opacity="0.45" transform="rotate(${r} ${x} ${y})"/>`).join('');
  const N = 21; const X = (i) => 16 + i * 12.4; const foot = (i, h) => { const x = X(i); return [[x, top(x) - h, 5], [x, top(x) - 7, 6], [x, top(x) - 2, 9.6], [x, top(x) + 1, 10]]; };
  const mine = []; const other = []; for (let i = 0; i < N; i += 1) (i % 2 ? mine : other).push(foot(i, i % 2 ? 17 : 12));
  const rail = (a, b, h) => { const p = []; for (let i = a; i <= b; i += 1) p.push([X(i), top(X(i)) - h - 1.5 * Math.sin(((i - a) / (b - a)) * Math.PI), 6]); return p; };
  const arms = [[[128, 66, 28], [92, 72, 17], [58, 92, 12], [34, 108, 8]], [[134, 72, 24], [110, 86, 15], [92, 98, 10], [84, 106, 7]], [[140, 74, 26], [141, 90, 15], [140, 104, 8]], [[146, 72, 24], [170, 86, 15], [188, 98, 10], [196, 106, 7]], [[152, 66, 28], [188, 72, 17], [222, 92, 12], [246, 108, 8]]];
  const neighbour = tree([...other, rail(0, 20, 12)], pale, { layers: 5, edge: 0.8 });
  const cell = tree([...mine, rail(1, 5, 17), rail(5, 9, 17), rail(9, 12, 17), rail(11, 15, 17), rail(15, 19, 17), ...arms], c, { layers: 9, shine: 0.42, shade: 0.24 });
  const soma = smooth([[140, 12], [166, 17], [184, 36], [184, 58], [168, 74], [140, 80], [112, 74], [96, 58], [96, 36], [114, 17]]);
  return art(280, 218, s, `${capillary}${cells}${endo}${neighbour.all}${cell.rim}<path d="${soma}" fill="${darker(c, 0.55)}" stroke="${darker(c, 0.55)}" stroke-width="2.4"/>${cell.body}<path d="${soma}" fill="${s.radial([[0, lighter(c, 0.55)], [0.55, c], [0.86, darker(c, 0.1)], [1, darker(c, 0.16)]], { cx: 0.38, cy: 0.3, r: 0.8 })}"/>${gbm}${s.ball(141, 44, 25, 19, '#6a5aa8', { shine: 0.45 })}${s.ball(149, 47, 6, 5, '#4b3d85', { sw: 0.5 })}`);
}

/** Muscle fascicle: fibres packed inside a connective-tissue sheath, a few drawn out to show their striations. */
export function muscleFibres() {
  const s = studio('mf'); const red = '#cf5a52'; const R = 62; const mouthX = 108; const k = 0.6; const r = 11.4; const list = [];
  for (let row = -3; row <= 3; row += 1) for (let j = -3; j <= 3; j += 1) { const z = (j + (row % 2 ? 0.5 : 0)) * 2 * r * 1.0; const y = row * r * 1.76; if (Math.hypot(z, y) < R - r * 0.75) list.push([z, y]); }
  const out = new Map([['-1,0', 62], ['0,1', 84], ['1,-1', 46], ['1,1', 30], ['-1,-2', 26], ['0,-1', 70]]);
  const pulled = (z, y) => { const row = Math.round(y / (r * 1.76)); const j = Math.round(z / (2 * r) - (row % 2 ? 0.5 : 0)); return out.get(`${row},${j}`) ?? 0; };
  const fibre = ([z, y]) => {
    const L = pulled(z, y); const x1 = mouthX + z * k; const x0 = x1 - 5 - L; const c = L ? '#d9655b' : red;
    const body = `<path d="M${f1(x0)} ${f1(y - r)}H${f1(x1)}A${f1(r * k)} ${r} 0 0 1 ${f1(x1)} ${f1(y + r)}H${f1(x0)}A${f1(r * k)} ${r} 0 0 1 ${f1(x0)} ${f1(y - r)}Z" fill="${s.linear([[0, lighter(c, 0.2)], [0.25, lighter(c, 0.42)], [0.6, c], [1, darker(c, 0.36)]])}" stroke="${darker(c, 0.5)}" stroke-width="1"/>`;
    let bands = ''; if (L) for (let x = x0 + 7; x < x1 + 2; x += 4.2) bands += `M${f1(x)} ${f1(y - r + 0.8)}A${f1(r * k)} ${r} 0 0 0 ${f1(x)} ${f1(y + r - 0.8)}`;
    const nucleus = L > 40 ? `<ellipse cx="${f1(x0 + L * 0.5)}" cy="${f1(y - r + 3.2)}" rx="6" ry="1.9" fill="#6a5aa8" stroke="#43366f" stroke-width="0.6"/>` : '';
    const dots = [[0, 0], [0, -6], [0, 6], [-2.4, -3], [2.4, -3], [-2.4, 3.2], [2.4, 3.2]].map(([a, b]) => `<ellipse cx="${f1(x0 + a * 0.95)}" cy="${f1(y + b)}" rx="0.95" ry="1.6" fill="${darker(red, 0.2)}"/>`).join('');
    return `${body}<path d="${bands}" fill="none" stroke="${darker(c, 0.38)}" stroke-width="1.1" opacity="0.6"/>${nucleus}<ellipse cx="${f1(x0)}" cy="${f1(y)}" rx="${f1(r * k)}" ry="${r}" fill="${s.dome('#efa79b', { shine: 0.45, shade: 0.16 })}" stroke="${darker(c, 0.45)}" stroke-width="1"/>${dots}`;
  };
  const sheath = `<path d="M${mouthX} ${-R}H246A${R * k} ${R} 0 0 1 246 ${R}H${mouthX}A${R * k} ${R} 0 0 1 ${mouthX} ${-R}Z" fill="${s.linear([[0, '#f3c9bd'], [0.22, '#f8ddd2'], [0.55, '#e3998e'], [1, '#a9504e']])}" stroke="#8f4a48" stroke-width="1.4"/>`;
  const streaks = Array.from({ length: 11 }, (_, i) => { const a = rad(-72 + i * 14.4); const y = R * Math.sin(a) * 0.98; const x = R * k * Math.cos(a); return `M${f1(mouthX + x + 5)} ${f1(y)}H${f1(242 + x)}`; }).join('');
  const face = `<ellipse cx="${mouthX}" cy="0" rx="${f1(R * k)}" ry="${R}" fill="${s.dome('#f3cfc2', { shine: 0.4, shade: 0.14 })}" stroke="#8f4a48" stroke-width="1.4"/>`;
  const vessel = tree([[[mouthX + 34, -34, 4], [166, -26, 4], [200, -32, 4], [256, -24, 3.6]], [[178, -28, 3], [196, -12, 2.6], [226, -6, 2], [262, -8, 1.6]]], '#cf4540', { layers: 4, edge: 0.6 }).all;
  return art(286, 196, s, `<g transform="translate(16 124) rotate(-12)">${sheath}<path d="${streaks}" stroke="#b5655f" stroke-width="1.1" opacity="0.5" stroke-linecap="round"/>${vessel}${face}${list.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(fibre).join('')}</g>`);
}

const SKIN = '#e6b696';
/** Shoulder and arm of a standing adult from the front, so that the upper arm is easy to recognise. */
export function wearableOnArm() {
  const s = studio('wa'); const soft = darker(SKIN, 0.3); const h = handBack(166, 214, 88, 0.6);
  const arm = [[138, 64, 44], [146, 92, 36], [152, 122, 30], [156, 146, 26], [160, 168, 25], [164, 196, 19], [166, 216, 17.5]];
  const trunk = { d: 'M6 0H60C60 16 62 26 76 32C94 39 120 40 138 43L138 92C126 102 116 128 114 150L115 232H6Z' };
  const shirt = form('wa-s', 'M6 60C26 62 42 52 48 34L76 33C78 62 90 84 120 97C115 116 113 136 113 152L115 232H6Z', '#7f9fc4', { depth: 12, sw: 1.3 });
  const folds = `<path d="M70 40C84 43 98 45 110 49M129 98C126 91 124 85 124 78" fill="none" stroke="${soft}" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/><path d="M146 143C151 147 158 147 163 143" fill="none" stroke="${soft}" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>`;
  return art(200, 284, s, `${skinParts(s, [...h.parts, trunk, arm], SKIN, { axis: [0, 0, 1, 0] })}${shirt}${h.detail}${folds}${wearable(s, 147.5, 98, 42, -12, 0.88)}`);
}

/**
 * Rodent standing on all fours, seen from the side, facing right, in a 300 x 175 box. The ground is y = 150.
 * kind 'mouse' has large ears and a short body; 'rat' has small ears, a long muzzle and a thicker tail.
 */
export function rodent(s, key, coat, { kind = 'mouse', obese = false, dark = false } = {}) {
  // C57BL/6: black fur with pigmented skin, so ears, tail, feet and nose are greyer than in an albino animal
  const black = coat === COAT.black; const rat = kind === 'rat'; const pinkish = black ? '#b08f8a' : '#e0aaa1'; const inner = black ? '#a58580' : '#e3a89f'; const snout = black ? '#7d6260' : '#dd938d';
  const line = black && dark ? '#a3a0a6' : darker(coat, 0.46); const crease = black ? '#0e0d10' : line; const mouth = black ? lighter(coat, 0.42) : line; const id = `${s.name ?? 'r'}-${key}`;
  const up = obese ? 15 : 0; const dn = obese ? 15 : 0; const shadeTone = darker(coat, 0.34);
  // nose, forehead, nape, shoulders, loin, rump, tail base, thigh, belly, chest, throat, chin
  const body = rat
    ? [[286, 82], [281, 75], [268, 67], [252, 58], [238, 51], [224, 50], [208, 54], [190, 56], [166, 52], [138, 45], [108, 44], [80, 52], [60, 70], [51, 92], [52, 114], [58, 130], [66, 140], [80, 145], [93, 143], [102, 135], [114, 131], [138, 133], [164, 130], [184, 125], [195, 126], [199, 133], [201, 141], [207, 142.5], [212, 139], [213, 130], [217, 118], [224, 107], [234, 98], [250, 95], [268, 93], [281, 90]]
    : [[280, 88], [275, 79], [263, 69], [249, 60], [234, 55], [218, 56], [200, 58 - up * 0.45], [176, 53 - up * 0.8], [148, 46 - up], [118, 45 - up], [90, 54 - up * 0.85], [70, 72 - up * 0.55], [60 - dn * 0.3, 94], [59 - dn * 0.3, 114], [64 - dn * 0.1, 130], [73, 141], [87, 145], [100, 143], [109, 136 + dn * 0.3], [122, 132 + dn * 0.66], [144, 133 + dn * 0.72], [166, 130 + dn * 0.6], [184, 125 + dn * 0.4], [192, 126 + dn * 0.2], [196, 133], [198, 141], [204, 142.500], [209, 139], [210, 130], [213, 120], [221, 110], [233, 103], [250, 102], [266, 99], [276, 95]];
  const tw = rat ? 10 : 7.4; const tx = rat ? 54 : 63;
  const tail = tube([[tx + 6, 112, tw], [tx - 14, 112, tw], [tx - 34, 120, tw * 0.94], [tx - 44, 138, tw * 0.86], [tx - 34, 156, tw * 0.76], [tx - 4, 163, tw * 0.64], [tx + 44, 163, tw * 0.5], [tx + 92, 161, tw * 0.36], [tx + 138, 163, tw * 0.2]], tw, black ? '#8d7573' : pinkish, { edge: 0.8, shade: 0.24, shine: 0.4 });
  // legs: furred upper part, bare foot with toes and claws
  const toes = (x, y, k, far) => { const c = far ? darker(pinkish, 0.14) : pinkish; return [[0, -1.4], [1.600, 1], [1, 3.200]].map(([a, b]) => `<path d="M${f1(x + a * k + 3.600)} ${f1(y + b * 0.7 + 0.5)}l3.600 1.500" stroke="#b9a59d" stroke-width="1.1" stroke-linecap="round"/>`).join('') + tree([[0, -1.4], [1.600, 1], [1, 3.200]].map(([a, b]) => [[x - 5, y, 4.600], [x + a * k, y + b * 0.7, 3.800], [x + a * k + 3.400, y + b * 0.7 + 0.4, 3]]), c, { layers: 4, edge: 0.7, shade: 0.2 }).all; };
  const front = (x, far) => { const c = far ? darker(pinkish, 0.14) : pinkish; const f = far ? darker(coat, 0.15) : coat; return tube([[x - 4, 134, 8], [x - 3, 143, 7], [x + 4, 147, 6.600], [x + 13, 148, 5.600]], 7, c, { edge: 0.8, shade: 0.22 }) + toes(x + 14, 147, 1, far) + form(`${id}-f${far ? 1 : 0}`, smooth([[x - 18, 100], [x + 2, 98], [x + 8, 112], [x + 5, 126], [x + 2.5, 138], [x - 2, 140.5], [x - 8, 139], [x - 10, 126], [x - 18, 114]]), f, { depth: 5, sw: far ? 1.2 : 0, outline: line }); };
  const paw = (x) => tube([[x - 4, 134, 8], [x - 2, 143, 7], [x + 5, 147, 6.600], [x + 14, 148, 5.600]], 7, pinkish, { edge: 0.8, shade: 0.22 }) + toes(x + 15, 147, 1, false);
  const hind = (x, far) => { const c = far ? darker(pinkish, 0.14) : pinkish; return tube([[x - 14, 141, 8], [x - 4, 146, 7.600], [x + 12, 147.5, 7], [x + 28, 148, 5.800]], 7, c, { edge: 0.8, shade: 0.22 }) + toes(x + 29, 147, 1, far); };
  const hx = rat ? 90 : 96; const fx = rat ? 212 : 208;
  const fur = (d, o = 0.3) => `<path d="${d}" fill="${shadeTone}" fill-opacity="${o}"/>`;
  const T = obese ? 10 : 0;
  // shading patches with tufted edges: belly, behind the shoulder, haunch, neck
  const patches = fur(`M100 ${133 + T}C124 ${123 + T} 150 ${122 + T} 160 ${121 + T}L164 ${126 + T}L170 ${119 + T}L176 ${124 + T}C184 118 190 116 196 116L200 140L120 ${152 + T}Z`, 0.22)
    + fur(rat ? 'M222 62C227 74 225 90 214 104L219 102L216 111L226 100C234 90 236 76 231 62Z' : 'M217 66C221 78 219 92 210 106L215 104L212 113L223 104C230 94 231 80 226 66Z', 0.16);
  const thigh = `<path d="M${hx + 11} 136C${hx + 25} 124 ${hx + 33} 103 ${hx + 20} ${86 - up * 0.2}" fill="none" stroke="${crease}" stroke-width="1.3" stroke-linecap="round" stroke-opacity="0.5"/>`;
  const glow = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${s.radial([[0, '#ffffff', o], [0.55, '#ffffff', o * 0.45], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;
  const dusk = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${s.radial([[0, shadeTone, o], [0.6, shadeTone, o * 0.5], [1, shadeTone, 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;
  const L = black ? 0.2 : coat === COAT.brown ? 0.3 : 0.75;
  const relief = glow(142, 62 - up * 0.8, 92, 26, L) + glow(240, 70, 34, 16, L * 0.8) + dusk(150, 138 + T, 110, 24, 0.5) + dusk(hx + 38, 106, 20, 40, 0.42) + dusk(fx + 10, 108, 22, 24, 0.4) + dusk(fx - 34, 118, 18, 24, 0.36) + glow(hx - 2, 112, 34, 34, L * 0.9) + glow(fx - 10, 106, 17, 24, L * 0.75);
  const e = rat ? [224, 46, 11.5, 15.5, 16] : [221, 47, 17.5, 20, 12];
  const ear = (dx, dy, k, far) => `<g transform="translate(${e[0] + dx} ${e[1] + dy}) rotate(${e[4] - (far ? -12 : 6)}) scale(${k})">${s.ball(0, 0, e[2], e[3], far ? darker(coat, 0.12) : black ? lighter(coat, 0.1) : coat, { sw: 1.3, shade: 0.18 })}${black && dark ? `<ellipse rx="${e[2]}" ry="${e[3]}" fill="none" stroke="${line}" stroke-width="1.3"/>` : ''}<path d="${smooth([[1, -e[3] * 0.74], [e[2] * 0.66, -e[3] * 0.2], [e[2] * 0.5, e[3] * 0.5], [-1, e[3] * 0.78], [-e[2] * 0.42, e[3] * 0.3], [-e[2] * 0.46, -e[3] * 0.36]])}" fill="${s.dome(inner, { shade: 0.26, shine: 0.35 })}"/></g>`;
  const ey = rat ? [257, 70] : [252, 75]; const nose = rat ? [285.5, 82] : [279.5, 88]; const wx = nose[0] - 14;
  const whisk = [[-11, 20], [-3, 25], [5, 25], [13, 19]].map(([dy, dx]) => `M${wx} ${nose[1] + 4}Q${wx + dx * 0.6} ${nose[1] + 4 + dy * 0.35} ${wx + dx} ${nose[1] + 4 + dy}`).join('');
  return `${tail}${ear(13, 2, 0.84, true)}${hind(hx + 16, true)}${front(fx + 14, true)}${hind(hx - 4, false)}${paw(fx - 4)}${form(`${id}-b`, smooth(body), coat, { depth: 15, sw: 1.5, light: 0.35, shade: 0.75, extra: relief + patches, outline: line })}${thigh}<path d="M${fx - 20} 100C${fx - 18} 110 ${fx - 16} 118 ${fx - 13} 126" fill="none" stroke="${crease}" stroke-width="1.2" stroke-linecap="round" stroke-opacity="0.5"/>${ear(0, 0, 1, false)}<circle cx="${ey[0]}" cy="${ey[1]}" r="${rat ? 4 : 4.800}" fill="${s.radial([[0, '#6b5a5a'], [0.5, '#221a1c'], [1, '#100b0d']])}" stroke="${black ? lighter(coat, 0.3) : darker(coat, 0.55)}" stroke-width="${black ? 1 : 0.7}"/><circle cx="${ey[0] - 1.4}" cy="${ey[1] - 1.600}" r="1.4" fill="#ffffff"/>${s.ball(nose[0], nose[1], 3.200, 3.800, snout, { sw: 0.8 })}<path d="M${nose[0] - 2} ${nose[1] + 6}Q${nose[0] - 10} ${nose[1] + 10} ${nose[0] - 19} ${nose[1] + 8}" fill="none" stroke="${mouth}" stroke-width="1.1" stroke-linecap="round"/><path d="${whisk}" fill="none" stroke="${black ? '#8e8a90' : mix(line, '#9a9a9a', 0.5)}" stroke-width="0.8" stroke-linecap="round"/>`;
}
/** True when the drawing is for a dark page. */
export const onDark = (t = {}) => Boolean(t.line) && parseInt(t.line.slice(1, 3), 16) > 128;
export const COAT = { black: '#423f45', brown: '#7a6a62', white: '#f1eeec' };
export const mouseArt = (s, coat, o = {}) => rodent(s, 'm', coat, o);
const rodentIcon = (id, coat, o) => (t) => { const s = studio(id); s.name = id; return art(292, 172, s, `<g transform="translate(-10 0)">${rodent(s, 'a', coat, { ...o, dark: onDark(t) })}</g>`); };

export const SOFT_ORGANS = {
  kidney: kidneySection, 'kidney-fibrotic': kidneyFibrotic, 'kidney-nephrectomy': nephrectomy, podocyte, 'muscle-fibres': muscleFibres, 'wearable-on-arm': wearableOnArm,
  mouse: rodentIcon('m1', COAT.black), 'mouse-brown': rodentIcon('m4', COAT.brown), 'mouse-white': rodentIcon('m2', COAT.white), 'mouse-obese': rodentIcon('m3', COAT.black, { obese: true }), rat: rodentIcon('r1', COAT.white, { kind: 'rat' }),
};
