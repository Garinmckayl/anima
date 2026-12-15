/**
 * kit/icons/soft-systems.mjs
 * Body systems as soft schematics: heat loss, the sweat gland, the circulation, and how the body gains, holds and loses water.
 * Organs are simplified and not to scale. Vessels are coloured by oxygen, as in textbook schematics: blood low in oxygen
 * (veins of the body, pulmonary arteries) is blue, blood rich in oxygen (pulmonary veins, aorta and arteries) is red.
 */
import { tube, smooth, studio, lighter, darker, mix, art, arrow, form, tree } from './soft.mjs';
import { figure, SKINS } from './soft-human.mjs';
import { skinBlock, TONE } from './soft-skin.mjs';
import { SOFT_ORGANS, onDark } from './soft-organs.mjs';

const f1 = (v) => Number(v.toFixed(1));
const named = (id) => { const s = studio(id); s.name = id; return s; };
const ART = '#d2473f'; const VEIN = '#5b74b8'; const BLUE = '#2f86c8'; const HEAT = '#e8643c'; const DUCT = '#6fa9d6';
const put = (x, y, k, b) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">${b}</g>`;
/** Give every id in borrowed markup a new name, so two drawings on one slide never share a gradient. */
function reId(svg, tag) {
  const ids = [...new Set([...svg.matchAll(/id="([^"]+)"/g)].map((m) => m[1]))];
  ids.forEach((id, i) => { const to = `soft-sy-${tag}-${i}`; svg = svg.split(`id="${id}"`).join(`id="${to}"`).split(`#${id})`).join(`#${to})`); });
  return svg;
}
/** Drop of water, point up, centred on its round part. */
const drop = (s, x, y, k = 1, c = '#8cc6ee') => s.shape(`M${f1(x)} ${f1(y - 20 * k)}C${f1(x + 8 * k)} ${f1(y - 8 * k)} ${f1(x + 13 * k)} ${f1(y)} ${f1(x + 13 * k)} ${f1(y + 7 * k)}A${f1(13 * k)} ${f1(13 * k)} 0 0 1 ${f1(x - 13 * k)} ${f1(y + 7 * k)}C${f1(x - 13 * k)} ${f1(y)} ${f1(x - 8 * k)} ${f1(y - 8 * k)} ${f1(x)} ${f1(y - 20 * k)}Z`, c, { shine: 0.75, sw: Math.max(0.7, k) });
/** Wavy arrow from a to b: heat or vapour leaving. */
function wave(a, b, color, { amp = 5, waves = 2, w = 3.6, head = 11 } = {}) {
  const dx = b[0] - a[0]; const dy = b[1] - a[1]; const l = Math.hypot(dx, dy); const n = [-dy / l, dx / l]; const N = waves * 8;
  const pts = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; const o = amp * Math.sin(t * waves * 2 * Math.PI) * Math.min(1, (1 - t) * 4); return [a[0] + dx * t + n[0] * o, a[1] + dy * t + n[1] * o]; });
  return arrow(pts, color, w, head);
}
/** Arrowhead sitting on a vessel, pointing along deg. */
const chev = (x, y, deg, c, k = 1) => `<path d="M${f1(6 * k)} 0L${f1(-4.5 * k)} ${f1(-5.5 * k)}L${f1(-2 * k)} 0L${f1(-4.5 * k)} ${f1(5.5 * k)}Z" transform="translate(${f1(x)} ${f1(y)}) rotate(${deg})" fill="${lighter(c, 0.82)}" stroke="${darker(c, 0.45)}" stroke-width="0.9" stroke-linejoin="round"/>`;

/** Pair of lungs with trachea; about 92 wide and 112 tall at k = 1, top of the trachea at (cx, y). */
function lungs(s, key, cx, y, k = 1) {
  const L = [[-14, 16], [-24, 20], [-34, 34], [-41, 56], [-45, 84], [-41, 104], [-26, 110], [-10, 106], [-5, 90], [-6, 60], [-8, 30]];
  const R = [[14, 16], [8, 30], [6, 58], [12, 74], [14, 90], [10, 106], [26, 110], [41, 104], [45, 84], [41, 56], [34, 34], [24, 20]];
  const c = '#eda3a7'; const at = (p) => p.map(([x, v]) => [cx + x * k, y + v * k]);
  const fissure = `<path d="M${f1(cx - 40 * k)} ${f1(y + 70 * k)}Q${f1(cx - 24 * k)} ${f1(y + 64 * k)} ${f1(cx - 10 * k)} ${f1(y + 50 * k)}M${f1(cx + 42 * k)} ${f1(y + 62 * k)}Q${f1(cx + 26 * k)} ${f1(y + 70 * k)} ${f1(cx + 12 * k)} ${f1(y + 92 * k)}" fill="none" stroke="${darker(c, 0.35)}" stroke-width="${f1(1.1 * k)}" stroke-linecap="round" opacity="0.7"/>`;
  const airway = tree([[[cx, y, 9 * k], [cx, y + 22 * k, 8.5 * k], [cx - 4 * k, y + 32 * k, 7 * k], [cx - 14 * k, y + 42 * k, 5.5 * k]], [[cx, y + 22 * k, 8.5 * k], [cx + 4 * k, y + 32 * k, 7 * k], [cx + 14 * k, y + 42 * k, 5.5 * k]]], '#eed9cd', { layers: 7, edge: 0.9 }).all;
  return form(`${key}-l`, smooth(at(L)), c, { depth: 8 * k, sw: 1.2 }) + form(`${key}-r`, smooth(at(R)), c, { depth: 8 * k, sw: 1.2 }) + fissure + airway;
}
/** Heart seen from the front; the right side (on the viewer's left) carries blood low in oxygen. About 96 wide at k = 1. */
function heart(s, key, cx, cy, k = 1) {
  const P = [[-4, -30], [-20, -42], [-40, -36], [-48, -14], [-42, 10], [-24, 32], [2, 49], [12, 48], [32, 26], [46, 2], [48, -24], [36, -40], [16, -40]].map(([x, y]) => [cx + x * k, cy + y * k]);
  const groove = `M${f1(cx - 2 * k)} ${f1(cy - 30 * k)}C${f1(cx + 2 * k)} ${f1(cy)} ${f1(cx + 2 * k)} ${f1(cy + 26 * k)} ${f1(cx + 8 * k)} ${f1(cy + 48 * k)}`;
  const right = `<path d="M${f1(cx - 60 * k)} ${f1(cy - 60 * k)}H${f1(cx - 2 * k)}C${f1(cx + 2 * k)} ${f1(cy)} ${f1(cx + 2 * k)} ${f1(cy + 26 * k)} ${f1(cx + 8 * k)} ${f1(cy + 60 * k)}H${f1(cx - 60 * k)}Z" fill="${VEIN}" opacity="0.62"/>`;
  return form(key, smooth(P), '#cf4a4e', { depth: 12 * k, sw: 1.4, extra: `${right}<path d="${groove}" fill="none" stroke="${darker('#cf4a4e', 0.45)}" stroke-width="${f1(2.2 * k)}" stroke-linecap="round" opacity="0.8"/>` });
}
/** Capillary bed: blood enters at xa in colour ca, spreads over rows of capillaries and leaves at xb in colour cb. */
function bed(xa, xb, y, rows, ca, cb, { w = 3, main = 8 } = {}) {
  const dir = Math.sign(xb - xa); const fa = xa + dir * 18; const fb = xb - dir * 18; let out = '';
  rows.forEach((ry, i) => {
    const pts = Array.from({ length: 7 }, (_, j) => [fa + ((fb - fa) * j) / 6, y + ry + 2 * Math.sin(j * 1.9 + i * 1.3)]);
    for (let p = 0; p < 3; p += 1) out += tube(pts.slice(p * 2, p * 2 + 3), w, mix(ca, cb, (p + 0.5) / 3), { cap: false, edge: 0.6, layers: 4 });
  });
  const fan = (x0, x1, c) => tree(rows.map((ry) => [[x0, y, main], [(x0 + x1) / 2, y + ry * 0.55, (main + w) / 2], [x1, y + ry, w]]), c, { layers: 6, edge: 0.8 }).all;
  return out + fan(xa, fa, ca) + fan(xb, fb, cb);
}

/**
 * Brain seen through the face of the library figure (head units: centre x = 0, eyes at y = 32), with the hypothalamus at its
 * base and the pituitary hanging below it. mark rings the hypothalamus.
 */
function brainFront(s, { mark = null, pituitary = false } = {}) {
  const hemi = (e) => smooth([[-1 * e, 7], [-8.5 * e, 5.5], [-14 * e, 9.5], [-15.6 * e, 16.5], [-13.8 * e, 23], [-7.5 * e, 26], [-1 * e, 24.5]]);
  const lobes = [1, -1].map((e) => `<path d="${hemi(e)}" fill="${s.dome('#eab1b0', { shade: 0.2 })}" stroke="#a65e66" stroke-width="0.9"/>`).join('') + '<path d="M-12 13q4 -3 7 0t5 -1M-12.5 19.5q4 -3 8 0M5 11q4 3 7.5 -1M4.5 18q4.5 -3 8.5 1" fill="none" stroke="#b0646d" stroke-width="0.8" stroke-linecap="round"/>';
  const ring = mark ? `<circle cx="0" cy="26.5" r="5.6" fill="${mark}" fill-opacity="0.3" stroke="${mark}" stroke-width="1.1"/>` : '';
  const pit = pituitary ? `${tube([[0, 27.5], [0, 31.5]], 1.4, '#c77d52', { edge: 0.4, layers: 3 })}${s.ball(0, 33, 2.4, 2.1, '#e09a45', { sw: 0.6 })}` : '';
  return `${lobes}${ring}${pit}${s.ball(0, 26.5, 2.9, 2.5, '#f08a3c', { sw: 0.7 })}`;
}

/** Warm body: the hypothalamus senses it; skin vessels widen, sweat glands work, heat leaves the skin. */
export function thermoregulation(t = {}) {
  const s = named('sy-th'); const k = 0.8; const X = 84; const Y = 10;
  const p = figure(s, { key: 'a', sex: 'm', shirt: '#7aa58a', skin: SKINS.light });
  const brain = brainFront(s, { mark: HEAT });
  // skin vessels of the forearms widen and flush
  const flush = [1, -1].map((e) => `<g opacity="0.8">${tube([[e * 55, 176, 3.4], [e * 58, 196, 3.8], [e * 57.5, 214, 3.4]], 3.6, ART, { edge: 0.5, layers: 5 })}${tube([[e * 50, 182], [e * 51, 200], [e * 54, 212]], 2.4, ART, { edge: 0.5, layers: 4 })}</g>`).join('');
  const beads = [[19, 30, 0.2], [-19, 31, 0.2], [58, 160, 0.26], [-60, 158, 0.26], [62, 228, 0.24], [-61, 226, 0.24], [9, 92, 0.24]].map(([x, y, q]) => drop(s, x, y, q)).join('');
  const clip = `<clipPath id="soft-sy-th-c"><rect x="-90" y="-20" width="180" height="${f1((250 - Y) / k)}"/></clipPath>`;
  const person = put(X, Y, k, `${clip}<g clip-path="url(#soft-sy-th-c)">${p}${flush}${beads}</g>${brain}`);
  // close-up: a widened skin vessel under a sweating surface
  const C = [204, 162]; const r = 48; const sk = TONE.light;
  const zoom = `<clipPath id="soft-sy-th-z"><circle cx="${C[0]}" cy="${C[1]}" r="${r}"/></clipPath><g clip-path="url(#soft-sy-th-z)"><rect x="${C[0] - r}" y="${C[1] - r}" width="${2 * r}" height="${2 * r}" fill="${s.linear([[0, '#f6c9bd'], [1, '#e29a8f']])}"/>`
    + `<path d="M${C[0] - r} ${C[1] - 26}H${C[0] + r}V${C[1] - 12}Q${C[0] + 24} ${C[1] - 6} ${C[0]} ${C[1] - 12}T${C[0] - r} ${C[1] - 10}Z" fill="${s.linear([[0, lighter(sk, 0.15)], [1, darker(sk, 0.12)]])}" stroke="${darker(sk, 0.42)}" stroke-width="1"/>`
    + `<rect x="${C[0] - r}" y="${C[1] - r}" width="${2 * r}" height="${r - 26}" fill="${onDark(t) ? '#232a33' : '#f4f8fb'}"/><path d="M${C[0] - r} ${C[1] - 26}H${C[0] + r}" stroke="${darker(sk, 0.42)}" stroke-width="1.2"/>`
    + `${tube([[C[0] - r - 4, C[1] + 16], [C[0] - 10, C[1] + 13], [C[0] + 14, C[1] + 16], [C[0] + r + 4, C[1] + 13]], 19, ART, { cap: false, shade: 0.3 })}`
    + [-22, 20].map((x) => `${arrow([[C[0] + x, C[1] + 1], [C[0] + x, C[1] - 7]], '#8e2f2b', 2.2, 6)}${arrow([[C[0] + x, C[1] + 31], [C[0] + x, C[1] + 39]], '#8e2f2b', 2.2, 6)}`).join('')
    + `</g>${drop(s, C[0] - 6, C[1] - 35, 0.46)}<circle cx="${C[0]}" cy="${C[1]}" r="${r}" fill="none" stroke="${onDark(t) ? '#c9d2da' : '#7d8a96'}" stroke-width="2"/>`;
  const lead = `<path d="M${f1(X + 62 * k)} ${f1(Y + 196 * k)}L${C[0] - r * 0.94} ${C[1] + 14}" stroke="${onDark(t) ? '#c9d2da' : '#7d8a96'}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
  const heat = wave([X - 52, 150], [X - 80, 96], HEAT) + wave([X + 58, 112], [X + 90, 62], HEAT) + wave([C[0] + 16, C[1] - 40], [C[0] + 26, C[1] - 92], HEAT, { amp: 4.5 });
  return art(256, 250, s, `${lead}${person}${zoom}${heat}`);
}

/** Eccrine sweat gland: a coiled secretory tube deep in the dermis, a duct to a pore at the surface, capillaries round the coil. */
export function sweatGland() {
  const s = named('sy-sg'); const top = 52; const cy = 178; const cx = 124;
  const skin = skinBlock(s, 'sy-sg', { x0: 10, x1: 238, top, dermis: 214, bottom: 244, deep: 0, hair: false, gland: false, vessels: false });
  // secretory coil: one tube wandering in loops inside an oval, as a ball of yarn does
  let x = cx - 30; let y = cy - 14; let h = 0.3; const coil = [[x, y]];
  for (let i = 0; i < 74; i += 1) {
    h += 0.5 + 0.42 * Math.sin(i * 0.61) + 0.2 * Math.sin(i * 1.7);
    const dx = (x - cx) / 36; const dy = (y - cy) / 19;
    if (dx * dx + dy * dy > 1) { let d = Math.atan2(cy - y, cx - x) - h; d = Math.atan2(Math.sin(d), Math.cos(d)); h += 0.55 * d; }
    x += 5.5 * Math.cos(h); y += 5.5 * Math.sin(h); coil.push([x, y]);
  }
  const px = 96; const duct = [[px, top - 1, 5]];
  for (let yy = top + 6, i = 0; yy < top + 34; yy += 5, i += 1) duct.push([px + (i % 2 ? 4 : -4), yy, 5]);
  duct.push([px - 2, top + 56, 5.4], [px + 4, top + 82, 5.6], [px - 3, cy - 46, 5.8], [cx - 40, cy - 28, 6], [coil[0][0], coil[0][1], 6]);
  const ductArt = tube(duct, 5.5, '#9cc8e6', { edge: 0.8 }); const coilArt = tube(coil.map(([a, b]) => [a, b, 8.5]), 8.5, DUCT, { edge: 0.9, piece: 3 });
  // capillary basket: venule behind the coil, arteriole and capillaries in front
  const cap = (pts, c, w = 2.4) => tube(pts, w, c, { edge: 0.5, layers: 4 });
  const behind = cap([[cx - 96, cy + 30], [cx - 50, cy + 28], [cx - 10, cy + 30], [cx + 30, cy + 26], [cx + 48, cy + 6], [cx + 42, cy - 18]], VEIN, 3.4);
  const front = cap([[cx - 100, cy - 6], [cx - 60, cy - 12], [cx - 34, cy - 26], [cx + 2, cy - 30], [cx + 36, cy - 20]], ART, 3.4)
    + cap([[cx - 34, cy - 26], [cx - 46, cy - 4], [cx - 32, cy + 22], [cx - 14, cy + 29]], mix(ART, VEIN, 0.5))
    + cap([[cx + 8, cy - 29], [cx + 14, cy - 8], [cx + 4, cy + 12], [cx + 14, cy + 28]], mix(ART, VEIN, 0.5))
    + cap([[cx + 36, cy - 20], [cx + 42, cy], [cx + 34, cy + 22]], mix(ART, VEIN, 0.6));
  const pore = `<path d="M${px - 6} ${top - 0.5}Q${px} ${top + 5} ${px + 6} ${top - 0.5}" fill="${darker(TONE.light, 0.35)}"/>`;
  return art(248, 250, s, `${skin}${behind}${ductArt}${coilArt}${front}${pore}${drop(s, px, top - 18, 0.8)}`);
}

/** Double circulation: right heart to lungs and back (top loop), left heart to the body and back (bottom loop). */
export function circulation() {
  const s = named('sy-ci'); const W = 10;
  const tissue = form('sy-ci-b', 'M44 212H196Q208 212 208 224V250Q208 262 196 262H44Q32 262 32 250V224Q32 212 44 212Z', '#f0d5c6', { depth: 8, sw: 1.2 });
  const lungBed = bed(82, 158, 76, [-12, -4, 4, 12], VEIN, ART, { w: 2.8, main: W - 2 });
  const bodyBed = bed(178, 62, 237, [-14, -5, 4, 13], ART, VEIN, { w: 2.8, main: W - 2 });
  const pa = tube([[104, 136], [76, 124], [46, 110], [38, 90], [52, 78], [84, 76]], W, VEIN, { cap: false });
  const vc = tube([[64, 237], [40, 236], [26, 214], [30, 184], [58, 166], [98, 152]], W, VEIN, { cap: false });
  const pv = tube([[156, 76], [188, 78], [202, 92], [196, 114], [166, 128], [136, 136]], W, ART, { cap: false });
  const ao = tube([[142, 150], [180, 164], [210, 182], [214, 214], [200, 236], [176, 237]], W, ART, { cap: false });
  const arrows = chev(39, 96, -90, VEIN, 1.4) + chev(27, 204, -100, VEIN, 1.4) + chev(201, 100, 95, ART, 1.4) + chev(213, 202, 92, ART, 1.4);
  return art(240, 270, s, `${tissue}${lungs(s, 'sy-ci-lu', 120, 4, 0.95)}${lungBed}${bodyBed}${pa}${vc}${pv}${ao}${heart(s, 'sy-ci-h', 120, 156, 0.74)}${arrows}`);
}

/** Small kidney section borrowed from the organ set, with its own ids. */
const kidneyAt = (tag, x, y, h, flip = false) => { const kd = SOFT_ORGANS.kidney({}); const q = h / kd.h; return `<g transform="translate(${f1(flip ? x + kd.w * q : x)} ${f1(y)}) scale(${f1(flip ? -q : q)} ${f1(q)})">${reId(kd.inner, tag)}</g>`; };
const glass = (s, x, y, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})"><path d="M0 0L4 44Q4.5 48 9 48H27Q31.5 48 32 44L36 0Z" fill="${s.linear([[0, '#eef7fc', 0.9], [1, '#bcd9ea', 0.85]], [0, 0, 1, 0])}"/><path d="M2.1 16L4 44Q4.5 48 9 48H27Q31.5 48 32 44L33.9 16Z" fill="${s.linear([[0, '#b3dbf3'], [1, '#5ea7d9']])}"/><path d="M0 0L4 44Q4.5 48 9 48H27Q31.5 48 32 44L36 0" fill="none" stroke="#6f96ad" stroke-width="1.4" stroke-linejoin="round"/><ellipse cx="18" cy="0" rx="18" ry="3.4" fill="#eaf5fb" stroke="#6f96ad" stroke-width="1.2"/><path d="M7 8L9.5 40" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/></g>`;
const apple = (s, x, y, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">${s.shape('M0 -12C-10 -20 -26 -14 -25 4C-24 20 -12 30 0 25C12 30 24 20 25 4C26 -14 10 -20 0 -12Z', '#d9534a', { shine: 0.55 })}${tube([[0, -11], [-1, -18], [2, -25]], 2.6, '#7a5233', { edge: 0.5, layers: 4 })}${s.shape('M2 -19C6 -28 16 -29 20 -24C14 -18 7 -17 2 -19Z', '#6aa84f', { sw: 0.9 })}</g>`;
/** A few cells, for the space inside cells. */
const cellBall = (s, x, y, R) => `${s.ball(x, y, R, R * 0.94, '#a99ad6', { sw: 1.4 })}${s.ball(x + R * 0.06, y + R * 0.05, R * 0.38, R * 0.36, '#7d6bb8', { sw: 0.8 })}`;
const rbc = (s, x, y, k = 1, r = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${k})">${s.ball(0, 0, 10, 7.6, '#d2473f', { sw: 1 })}<ellipse cx="0.5" cy="0.5" rx="4.8" ry="3.2" fill="${darker('#d2473f', 0.26)}" opacity="0.75"/></g>`;
const both = (a, b, c, w = 4.2, h = 11) => arrow([a, b], c, w, h) + arrow([b, a], c, w, h);

/** Water in (drink, food), held in cells, tissue fluid and plasma, and lost as urine, sweat, breath and stool. */
export function waterBalance(t = {}) {
  const s = named('sy-wb'); const top = 84; const bot = 196; const X = [12, 96, 132, 170];
  const box = `<clipPath id="soft-sy-wb-c"><rect x="${X[0]}" y="${top}" width="${X[3] - X[0]}" height="${bot - top}" rx="12"/></clipPath><g clip-path="url(#soft-sy-wb-c)"><rect x="${X[0]}" y="${top}" width="${X[1] - X[0]}" height="${bot - top}" fill="${s.linear([[0, '#e2dcf4'], [1, '#c3b7e3']])}"/><rect x="${X[1]}" y="${top}" width="${X[2] - X[1]}" height="${bot - top}" fill="${s.linear([[0, '#e2f1fa'], [1, '#b4d7ec']])}"/><rect x="${X[2]}" y="${top}" width="${X[3] - X[2]}" height="${bot - top}" fill="${s.linear([[0, '#f8e2ad'], [1, '#e6bd62']])}"/>`
    + [[36, 110, 19], [74, 122, 17], [40, 162, 18], [76, 172, 15]].map(([x, y, R]) => cellBall(s, x, y, R)).join('')
    + Array.from({ length: 6 }, (_, i) => `<path d="M${X[1] + 6 + (i % 2) * 4} ${top + 10 + i * 18}q6 -5 12 0t12 0" fill="none" stroke="#8fb3c9" stroke-width="1.8" stroke-linecap="round"/>`).join('')
    + [[151, 100, 20], [147, 126, 70], [153, 150, 140], [148, 176, 30]].map(([x, y, r]) => rbc(s, x, y, 0.85, r)).join('')
    + `</g><rect x="${X[0]}" y="${top}" width="${X[3] - X[0]}" height="${bot - top}" rx="12" fill="none" stroke="#7a6f99" stroke-width="1.6"/><path d="M${X[1]} ${top}V${bot}M${X[2]} ${top}V${bot}" stroke="#7a6f99" stroke-width="1.4" stroke-dasharray="5 3"/>`;
  const swap = both([X[1] - 14, 140], [X[1] + 14, 140], BLUE) + both([X[2] - 13, 112], [X[2] + 13, 112], BLUE);
  const intake = `${glass(s, 92, 14, 0.8)}${apple(s, 150, 40, 0.72)}${arrow([[148, 62], [150, 74], [151, 96]], BLUE, 5, 13)}${arrow([[108, 56], [124, 72], [146, 96]], BLUE, 5, 13)}`;
  // losses, top to bottom: breath (lungs), sweat (skin), urine (kidney), stool (gut)
  const R = 214; const vap = onDark(t) ? '#bfe3f7' : '#7fb6d8';
  const lungLoss = `${lungs(s, 'sy-wb-lu', R, 6, 0.46)}${wave([R + 26, 34], [R + 38, 6], vap, { amp: 3, w: 2.6, head: 8 })}`;
  const skinLoss = `<path d="M${R - 22} 104H${R + 22}V118H${R - 22}Z" fill="${s.linear([[0, lighter(TONE.light, 0.2)], [1, darker(TONE.light, 0.1)]])}" stroke="${darker(TONE.light, 0.45)}" stroke-width="1"/><path d="M${R - 22} 118H${R + 22}V128H${R - 22}Z" fill="#eaa59b" stroke="#b9695f" stroke-width="0.9"/>${drop(s, R, 94, 0.52)}`;
  const kid = kidneyAt('wbk', R - 22, 138, 50);
  const gut = tube([[R - 14, 204], [R - 20, 214], [R - 10, 224], [R + 4, 220], [R + 2, 208], [R - 8, 210], [R - 6, 218], [R + 10, 228], [R + 22, 222]], 7, '#e7a08f', { edge: 0.8 }) + s.ball(R + 24, 236, 5.5, 4.2, '#8a5a3c', { sw: 0.8 });
  const out = [[52], [112], [162], [214]].map(([y], i) => arrow([[X[3] + 2, 120 + i * 12], [(X[3] + R - 24) / 2 + 4, (120 + i * 12 + y) / 2], [R - 26, y]], BLUE, 4.4, 12)).join('');
  return art(250, 250, s, `${box}${swap}${intake}${out}${lungLoss}${skinLoss}${kid}${gut}`);
}

/** Water handling: the brain senses concentrated plasma, prompts thirst and releases vasopressin; the kidney keeps water and makes concentrated urine. */
export function renalWater(t = {}) {
  const s = named('sy-rw'); const k = 0.86; const X = 148; const Y = 6; const dark = onDark(t);
  const at = (x, y) => [f1(X + x * k), f1(Y + y * k)];
  const clip = `<clipPath id="soft-sy-rw-c"><rect x="-90" y="-10" width="180" height="${f1((270 - Y) / k + 10)}"/></clipPath>`;
  // plasma: a vessel from the pituitary down the trunk to the kidney, carrying vasopressin
  const V = [[0, 34], [-3, 56], [-9, 100], [-10, 150], [-6, 178], [6, 186]];
  const vessel = tube(V.map(([x, y]) => [x, y]), 6.5, '#d2564d', { shade: 0.3, edge: 0.9 });
  const hormone = [[-4, 70], [-8, 96], [-9.6, 124], [-9.4, 152]].map(([x, y]) => s.ball(x, y, 2.5, 2.5, '#5fd0b4', { sw: 0.7 })).join('');
  const kid = kidneyAt('rwk', 2, 162, 46, true);
  // ureter to the bladder, which holds concentrated, darker urine
  const ureter = tube([[14, 204], [12, 220], [6, 234]], 2.6, '#e8d68a', { edge: 0.6, layers: 4 });
  const bladder = s.shape('M-17 236C-18 222 18 222 17 236C16 248 6 254 0 254C-6 254 -16 248 -17 236Z', '#dca735', { shine: 0.5 });
  const inside = `${clip}<g clip-path="url(#soft-sy-rw-c)">${figure(s, { key: 'a', sex: 'n', silhouette: dark ? '#38424d' : '#e3e8ed' })}</g>${vessel}${hormone}${chev(-9.8, 138, 92, '#d2564d', 0.8)}${kid}${ureter}${bladder}${brainFront(s, { pituitary: true })}`;
  // loop: thirst -> drink -> plasma; the kidney returns water to plasma
  const gx = 30; const gy = 86; const [bx, by] = at(-16, 12); const [vx, vy] = at(-11, 118); const [kx, ky] = at(36, 168); const [rx, ry] = at(-4, 128);
  const loop = arrow([[bx, by], [bx - 40, by - 4], [gx + 20, gy - 10]], BLUE, 4.4, 12)
    + arrow([[gx + 30, gy + 50], [gx + 52, vy + 6], [vx - 6, vy]], BLUE, 4.4, 12)
    + arrow([[kx, ky], [kx + 12, ky - 26], [rx + 26, ry - 2], [rx + 6, ry]], BLUE, 4.4, 12);
  return art(240, 270, s, `${put(X, Y, k, inside)}${glass(s, gx, gy, 0.95)}${loop}`);
}

export const SOFT_SYSTEMS = { thermoregulation, 'sweat-gland': sweatGland, circulation, 'water-balance': waterBalance, 'renal-water-handling': renalWater };
