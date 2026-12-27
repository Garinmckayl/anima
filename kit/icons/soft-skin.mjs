/**
 * kit/icons/soft-skin.mjs
 * Skin in section, and light or current passing through it. Original schematics: layers, vessels and light paths are
 * arranged for legibility and are not to scale. Light depth rises from blue to near-infrared across the visible range;
 * no depth, wavelength or product value is implied.
 */
import { tube, smooth, spline, studio, lighter, darker, mix, art, arrow } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
/** Small repeatable jitter. */
const wob = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1; };
export const TONE = { light: '#f0c3a2', medium: '#c98f68', dark: '#7b4c36' };
const ART = '#d2473f'; const VEIN = '#5b74b8';

/**
 * Block of skin. The front face runs from x0 to x1, with the surface at y = top.
 * water 0..1 scatters tissue water through the dermis; dry deepens the furrows and thins the vessels.
 */
export function skinBlock(s, id, { x0 = 10, x1 = 206, top = 44, dermis = 128, bottom = 196, deep = 26, tone = TONE.light, water = 0, dry = false, hair = true, gland = true, vessels = true, per = 33 } = {}) {
  const rise = -deep * 0.72; const W = x1 - x0; const clip = `soft-skin-${id}`; const melanin = darker(tone, 0.2);
  const edge = (x) => top + 27 + 8 * Math.cos(((x - x0) / per) * 2 * Math.PI);
  const surf = (x) => top + (dry ? 2.6 * Math.max(0, Math.sin((x - x0) * 0.42)) ** 3 * 1.6 : 0.8 * Math.sin((x - x0) * 0.3));
  const xs = Array.from({ length: Math.round(W / 2) + 1 }, (_, i) => x0 + (i * W) / Math.round(W / 2));
  const low = (x) => dermis + 4 * Math.sin((x - x0) * 0.045);
  let out = '';
  // fat: packed lobules
  const fatFill = s.dome('#f5d88f', { shade: 0.16, shine: 0.6 }); let fat = `<rect x="${x0}" y="${dermis - 6}" width="${W}" height="${bottom - dermis + 8}" fill="#e2b766"/>`;
  for (let r = 0; dermis + r * 17 < bottom + 14; r += 1) for (let x = x0 - 6 + (r % 2) * 11; x < x1 + 14; x += 22) { const cx = x + 2 * wob(r, x); const cy = dermis + 8 + r * 17 + 1.5 * wob(x, r); fat += `<path d="${smooth(Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * 2 * Math.PI; const q = 1 + 0.06 * wob(k + r, x); return [cx + 11 * q * Math.cos(a), cy + 9 * q * Math.sin(a)]; }))}" fill="${fatFill}" stroke="#c9974b" stroke-width="0.8"/>`; }
  out += fat;
  // dermis with collagen
  out += `<path d="${poly([...xs.map((x) => [x, top + 8]), ...xs.slice().reverse().map((x) => [x, low(x)])])}Z" fill="${s.linear([[0, dry ? '#e8aa9c' : '#f3bdb0'], [1, dry ? '#cf8479' : '#e0948a']])}" stroke="#b9695f" stroke-width="0.9"/>`;
  let fibre = ''; for (let i = 0; i < 16; i += 1) { const y = top + 46 + (i * 5.1) % (dermis - top - 50); const x = x0 + ((i * 47) % W); const l = 24 + 8 * wob(i, 3); fibre += `M${f1(x)} ${f1(y)}q${f1(l / 4)} ${f1(-4 + 2 * wob(i, 1))} ${f1(l / 2)} 0t${f1(l / 2)} 0`; }
  out += `<path d="${fibre}" fill="none" stroke="#fbe3da" stroke-width="1.7" stroke-linecap="round" opacity="0.6"/>`;
  if (vessels) {
    const thin = dry ? 0.68 : 1; const yA = dermis - 8; const run = (y, a) => Array.from({ length: 7 }, (_, i) => [x0 - 8 + (i * (W + 16)) / 6, y + a * Math.sin(i * 1.7)]);
    out += tube(run(yA - 9, 2.4), 6.5 * thin, VEIN, { cap: false }) + tube(run(yA + 1, 2), 6 * thin, ART, { cap: false });
    const mid = top + 45; out += tube(run(mid + 3.5, 1.2), 3 * thin, VEIN, { cap: false, edge: 0.7 }) + tube(run(mid, 1.2), 2.6 * thin, ART, { cap: false, edge: 0.7 });
    for (const [x, c, d] of [[x0 + W * 0.29, ART, 0], [x0 + W * 0.33, VEIN, 1], [x0 + W * 0.6, ART, 0], [x0 + W * 0.64, VEIN, 1]]) out += tube([[x, yA - (d ? 9 : 0)], [x + 3, (yA + mid) / 2], [x, mid + d * 3]], 3.4 * thin, c, { cap: false, edge: 0.7 });
    for (let x = x0 + per / 2; x < x1 - 4; x += per) { const tip = edge(x) + 4.5; out += tube([[x + 3, mid + 3], [x + 3.2, tip + 8], [x, tip]], 2.3 * thin, VEIN, { edge: 0.5, layers: 4 }) + tube([[x - 3, mid], [x - 3.2, tip + 8], [x, tip]], 2.3 * thin, ART, { edge: 0.5, layers: 4 }); }
  }
  if (water) { const fill = s.dome('#7cc0ee', { shine: 0.7 }); for (let i = 0; i < Math.round(46 * water); i += 1) { const x = x0 + 7 + (((i + 1) * 0.7549) % 1) * (W - 14); const y = top + 50 + (((i + 1) * 0.5698) % 1) * (dermis - top - 58); out += `<circle cx="${f1(x)}" cy="${f1(y)}" r="2.5" fill="${fill}" stroke="#3f7fae" stroke-width="0.6"/>`; } }
  // epidermis: living cells, pigmented basal row, then flat dead cells at the surface
  const epi = poly([...xs.map((x) => [x, surf(x)]), ...xs.slice().reverse().map((x) => [x, edge(x)])]);
  out += `<path d="${epi}Z" fill="${s.linear([[0, lighter(tone, 0.12)], [0.6, tone], [1, darker(tone, 0.12)]])}" stroke="${darker(tone, 0.42)}" stroke-width="1"/>`;
  const cellFill = s.dome(lighter(tone, 0.12), { shade: 0.12 }); let cells = '';
  for (let r = 0; r < 3; r += 1) for (let x = x0 + 4 + (r % 2) * 4.5; x < x1 - 3; x += 9) { const y = top + 8.5 + r * 5.6; if (y < edge(x) - 5.5) cells += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="4.2" ry="${f1(1.9 + r * 0.45)}" fill="${cellFill}" stroke="${darker(tone, 0.3)}" stroke-width="0.5"/>`; }
  const basal = s.dome(melanin, { shade: 0.2, shine: 0.35 }); for (let x = x0 + 2.5; x < x1; x += 4.8) cells += `<ellipse cx="${f1(x)}" cy="${f1(edge(x) - 2.7)}" rx="2.2" ry="2.9" fill="${basal}" stroke="${darker(tone, 0.5)}" stroke-width="0.5"/>`;
  out += cells;
  const corneum = lighter(tone, 0.5); out += `<path d="${poly([...xs.map((x) => [x, surf(x)]), ...xs.slice().reverse().map((x) => [x, surf(x) + 5.4])])}Z" fill="${corneum}" stroke="${darker(tone, 0.3)}" stroke-width="0.7"/><path d="${poly(xs.map((x) => [x, surf(x) + 2.7]))}" fill="none" stroke="${darker(tone, 0.22)}" stroke-width="0.6" stroke-dasharray="7 2.5"/>`;
  if (gland) { const g = x0 + W * 0.79; out += tube([[g, top - 1, 4], [g + 2, top + 14, 4], [g - 2, top + 24, 4], [g, top + 48, 4], [g - 1, dermis - 26, 4.4], [g + 8, dermis - 19, 6], [g + 10, dermis - 8, 6], [g - 8, dermis - 8, 6], [g - 10, dermis - 18, 6], [g + 4, dermis - 14, 6], [g + 2, dermis - 2, 6], [g - 10, dermis, 6]], 5, '#8fb7cf', { edge: 0.8 }); }
  if (hair) {
    const h = x0 + W * 0.115; const root = dermis - 12;
    out += `<path d="M${h - 4} ${top}C${h - 4.5} ${top + 40} ${h - 4} ${root - 20} ${h - 6} ${root - 6}C${h - 8} ${root + 7} ${h + 8} ${root + 7} ${h + 6} ${root - 6}C${h + 4} ${root - 20} ${h + 4.5} ${top + 40} ${h + 4} ${top}Z" fill="${s.linear([[0, lighter(tone, 0.2)], [0.5, darker(tone, 0.08)], [1, darker(tone, 0.28)]], [0, 0, 1, 0])}" stroke="${darker(tone, 0.5)}" stroke-width="0.9"/>${s.ball(h + 9.5, top + 43, 5.4, 8, '#f2d9a0', { sw: 0.8, rot: 24 })}${s.ball(h, root - 1, 4, 4.4, '#6d4a3c', { sw: 0.6 })}`;
    out += tube([[h, root - 4, 2.8], [h, top + 30, 2.6], [h, top - 4, 2.4], [h + 5, top - 22, 1.8], [h + 14, top - 36, 0.8]], 2.4, '#4a352c', { edge: 0.4, layers: 4 });
  }
  // top and side faces
  const topFace = deep ? `<path d="M${x0} ${top}L${x0 + deep} ${top + rise}H${x1 + deep}L${x1} ${top}Z" fill="${s.linear([[0, lighter(tone, 0.34)], [1, tone]], [0, 0, 1, 1])}" stroke="${darker(tone, 0.42)}" stroke-width="1"/><path d="${Array.from({ length: 12 }, (_, i) => { const a = x0 + 3 + i * ((W - 18) / 11.5); const u = 0.04 + 0.05 * (i % 2); return `M${f1(a + deep * u)} ${f1(top + rise * u)}L${f1(a + deep * 0.95 + 13)} ${f1(top + rise * 0.95)}M${f1(a + 13 + deep * u)} ${f1(top + rise * u)}L${f1(a + deep * 0.95 - 1)} ${f1(top + rise * 0.95)}`; }).join('')}" fill="none" stroke="${darker(tone, 0.32)}" stroke-width="${dry ? 1.5 : 0.7}" stroke-linejoin="round" opacity="${dry ? 0.8 : 0.35}"/>` : '';
  const band = (a, b, c) => `<path d="M${x1} ${f1(a)}L${x1 + deep} ${f1(a + rise)}V${f1(b + rise)}L${x1} ${f1(b)}Z" fill="${c}" stroke="${darker(c, 0.35)}" stroke-width="0.8"/>`;
  const side = deep ? band(dermis, bottom, '#dbb163') + band(top + 30, dermis, '#c97f75') + band(top + 5, top + 30, darker(tone, 0.2)) + band(top, top + 5, lighter(tone, 0.2)) : '';
  const hairTop = hair ? tube([[x0 + W * 0.115, top - 1, 2.4], [x0 + W * 0.115 + 5, top - 22, 1.8], [x0 + W * 0.115 + 14, top - 36, 0.8]], 2.4, '#4a352c', { edge: 0.4, layers: 4 }) : '';
  return `<clipPath id="${clip}"><rect x="${x0}" y="${top - 1}" width="${W}" height="${bottom - top + 1}"/></clipPath>${topFace}${side}<g clip-path="url(#${clip})">${out}</g><path d="M${x0} ${top}V${bottom}H${x1}V${top}" fill="none" stroke="#8f5a4c" stroke-width="1.3" stroke-linejoin="round"/>${hairTop}`;
}
const whole = (id, o) => () => { const s = studio(id); return art(242, 206, s, skinBlock(s, id, o)); };

/** Magnified epidermis: the same number of pigment cells, with more or less pigment passed to their neighbours. */
function epidermis(id, tone, load) {
  return () => {
    const s = studio(id); const edge = (x) => 168 + 10 * Math.cos((x / 74) * Math.PI * 2); let o = `<rect x="8" y="30" width="224" height="192" fill="#eeb0a4"/>`;
    const rows = [[42, 5, 26], [53, 6, 25], [67, 9, 25], [86, 12, 26], [109, 13, 25], [133, 13, 26]]; const fill = s.dome(tone, { shade: 0.14 }); const nuc = s.dome('#a77bb0', { shade: 0.25 }); const pig = s.dome('#5a3826', { shine: 0.3 });
    o += `<path d="M8 30H232V${edge(232)}${Array.from({ length: 57 }, (_, i) => { const x = 232 - i * 4; return `L${x} ${f1(edge(x))}`; }).join('')}Z" fill="${darker(tone, 0.14)}"/>`;
    const grains = (x, y, rx, n) => Array.from({ length: n }, (_, k) => { const a = -2.9 + (k / Math.max(1, n - 1)) * 2.7; const q = k % 2 ? 0.95 : 0.66; return `<ellipse cx="${f1(x + rx * q * Math.cos(a))}" cy="${f1(y + 8.5 * q * Math.sin(a))}" rx="1.9" ry="1.2" fill="${pig}" transform="rotate(${f1(a * 57 + 90)} ${f1(x + rx * q * Math.cos(a))} ${f1(y + 8.5 * q * Math.sin(a))})"/>`; }).join('');
    rows.forEach(([y, ry, step], r) => { for (let x = 8 + (r % 2) * (step / 2); x < 244; x += step) { o += `<path d="${smooth([[x - step / 2 + 1, y], [x - step / 4, y - ry + 1], [x + step / 4, y - ry + 1], [x + step / 2 - 1, y], [x + step / 4, y + ry - 1], [x - step / 4, y + ry - 1]])}" fill="${fill}" stroke="${darker(tone, 0.42)}" stroke-width="0.9"/>`; if (r > 1) o += `<ellipse cx="${f1(x)}" cy="${y + 1}" rx="${r > 2 ? 5 : 5.5}" ry="${r > 2 ? 4.4 : 2.6}" fill="${nuc}" stroke="#6f4a7c" stroke-width="0.6"/>` + grains(x, y, 9, Math.round(load * [0, 0, 2, 4, 6, 8][r])); } });
    // basal row, with two pigment cells among it
    for (let i = 0; i < 16; i += 1) { const x = 10 + i * 15.2; const y = edge(x) - 12; if ([4, 11].includes(i)) continue; o += `<path d="${smooth([[x - 7, y - 8], [x, y - 11], [x + 7, y - 8], [x + 6.6, y + 8], [x, y + 10], [x - 6.6, y + 8]])}" fill="${fill}" stroke="${darker(tone, 0.42)}" stroke-width="0.9"/><ellipse cx="${f1(x)}" cy="${f1(y + 3)}" rx="4" ry="4.6" fill="${nuc}" stroke="#6f4a7c" stroke-width="0.6"/>${grains(x, y, 5.6, Math.round(load * 7))}`; }
    for (const i of [4, 11]) { const x = 10 + i * 15.2; const y = edge(x) - 10; const c = '#b98d5e'; o += [[[-20, -22], [-34, -32]], [[-7, -30], [-12, -50]], [[9, -28], [14, -48]], [[20, -20], [34, -28]]].map(([a, b]) => tube([[x, y, 8], [x + a[0], y + a[1], 4.4], [x + b[0], y + b[1], 2]], 5, c, { edge: 0.8 })).join('') + s.ball(x, y, 10, 10.5, c, { sw: 0.9 }) + s.ball(x, y + 2, 5, 5, '#8a5f95', { sw: 0.6 }) + Array.from({ length: Math.round(3 + load * 7) }, (_, k) => `<circle cx="${f1(x - 13 + k * 2.9)}" cy="${f1(y - 13 - Math.abs(k - 4.5) * 1.5)}" r="1.5" fill="${pig}"/>`).join(''); }
    o += `<path d="${poly(Array.from({ length: 57 }, (_, i) => [8 + i * 4, edge(8 + i * 4) + 1]))}" fill="none" stroke="#c9787a" stroke-width="3"/>`;
    const corn = [34, 27, 20].map((y, k) => `<path d="M8 ${y}${Array.from({ length: 8 }, () => 'q14 -4 28 0').join('')}V${y + 7}H8Z" fill="${lighter(tone, 0.55 - k * 0.08)}" stroke="${darker(tone, 0.28)}" stroke-width="0.8"/>`).join('');
    return art(240, 230, s, `<clipPath id="soft-ep-${id}"><rect x="8" y="10" width="224" height="212" rx="6"/></clipPath><g clip-path="url(#soft-ep-${id})">${o}${corn}</g><path d="M8 24V216Q8 222 14 222H226Q232 222 232 216V24" fill="none" stroke="#8f5a4c" stroke-width="1.4"/>`);
  };
}
/** Capillary loops in the papillae of the dermis. */
export function capillaries() {
  const s = studio('cap'); const edge = (x) => 62 + 24 * Math.cos(((x - 10) / 73) * 2 * Math.PI); const xs = Array.from({ length: 111 }, (_, i) => 10 + i * 2); let o = `<rect x="10" y="20" width="220" height="196" fill="${s.linear([[0, '#f5c6ba'], [1, '#e39c91']])}"/>`;
  for (let i = 0; i < 18; i += 1) o += `<path d="M${14 + ((i * 53) % 190)} ${112 + ((i * 29) % 96)}q8 -6 16 0t16 0" fill="none" stroke="#fce6de" stroke-width="2" opacity="0.6" stroke-linecap="round"/>`;
  o += tube([[0, 196], [80, 202], [160, 194], [240, 200]], 13, VEIN, { cap: false }) + tube([[0, 172], [80, 168], [160, 176], [240, 170]], 10, ART, { cap: false });
  for (const x of [46.5, 119.5, 192.5]) {
    const tip = edge(x) + 12; const P = mix(ART, VEIN, 0.5);
    o += tube([[x + 14, 198, 8], [x + 12, 150, 7], [x + 11, tip + 26, 6], [x + 7, tip + 4, 5.5]], 6, VEIN) + tube([[x - 14, 170, 7], [x - 12, 140, 6], [x - 11, tip + 26, 5.5], [x - 7, tip + 4, 5]], 6, ART) + tube([[x - 8, tip + 6, 5], [x, tip - 1, 5.2], [x + 8, tip + 6, 5.5]], 5, P);
    o += [[x - 11.5, tip + 34, 80], [x - 12, 138, 84], [x + 11.5, tip + 40, 96], [x, tip - 1, 0]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${f1(b)}" rx="3" ry="1.7" fill="#f08a80" stroke="#8e2f30" stroke-width="0.6" transform="rotate(${r} ${a} ${f1(b)})"/>`).join('');
  }
  const tone = TONE.light; o += `<path d="M10 14H230${xs.slice().reverse().map((x) => `L${x} ${f1(edge(x))}`).join('')}Z" fill="${s.linear([[0, lighter(tone, 0.3)], [1, darker(tone, 0.08)]])}" stroke="${darker(tone, 0.42)}" stroke-width="1.2"/>`;
  const basal = s.dome(darker(tone, 0.18), { shade: 0.2 }); for (let i = 0; i < 37; i += 1) { const x = 12 + i * 6; o += `<ellipse cx="${x}" cy="${f1(edge(x) - 4.5)}" rx="2.9" ry="4.2" fill="${basal}" stroke="${darker(tone, 0.48)}" stroke-width="0.6"/>`; }
  return art(240, 222, s, `<clipPath id="soft-cap-c"><rect x="10" y="10" width="220" height="206" rx="6"/></clipPath><g clip-path="url(#soft-cap-c)">${o}<rect x="10" y="10" width="220" height="9" fill="${lighter(tone, 0.55)}"/></g><rect x="10" y="10" width="220" height="206" rx="6" fill="none" stroke="#8f5a4c" stroke-width="1.4"/>`);
}

const plate = (s, x, y, w, h, r, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${s.linear([[0, lighter(c, 0.5)], [0.4, c], [1, darker(c, 0.28)]])}" stroke="${darker(c, 0.5)}" stroke-width="1.2"/>`;
/** Curved band of light from a source at a to a detector at b, widest at its deepest point. */
function lightArc(s, a, b, y, depth, c, w) {
  const mid = (a + b) / 2; const c1 = spline([[a, y, 5], [a + (mid - a) * 0.32, y + depth * 0.72, w * 0.8], [mid, y + depth, w], [b - (b - mid) * 0.32, y + depth * 0.72, w * 0.8], [b, y, 5]], 3); const out = (k) => { const L = []; const R = []; c1.forEach(([x, v, q], i) => { const p = c1[Math.max(0, i - 1)]; const n = c1[Math.min(c1.length - 1, i + 1)]; const l = Math.hypot(n[0] - p[0], n[1] - p[1]) || 1; const u = [-(n[1] - p[1]) / l, (n[0] - p[0]) / l]; const h = (q / 2) * k; L.push([x + u[0] * h, v + u[1] * h]); R.push([x - u[0] * h, v - u[1] * h]); }); return `${poly([...L, ...R.reverse()])}Z`; };
  return [[1, 0.2], [0.72, 0.26], [0.42, 0.34], [0.16, 0.7]].map(([k, q]) => `<path d="${out(k)}" fill="${k < 0.2 ? lighter(c, 0.55) : c}" fill-opacity="${q}"/>`).join('');
}
export function opticalPath() {
  const s = studio('op'); const c = '#ee3f34'; const chip = (x, w, col) => plate(s, x - w / 2, 33, w, 11, 2, col);
  return art(242, 216, s, `<g transform="translate(0 10)">${skinBlock(s, 'op', { hair: false, gland: false, deep: 26 })}</g>${lightArc(s, 46, 106, 54, 46, c, 15)}${lightArc(s, 46, 174, 54, 88, c, 24)}${plate(s, 18, 16, 182, 32, 9, '#75838f')}<rect x="24" y="22" width="170" height="12" rx="5" fill="#26313b"/><g transform="translate(0 10)">${chip(46, 24, '#e2574c')}${chip(106, 24, '#3d5f86')}${chip(174, 24, '#3d5f86')}</g><circle cx="46" cy="28" r="3.6" fill="#ff8d80"/><circle cx="106" cy="28" r="3.6" fill="#86c2ee"/><circle cx="174" cy="28" r="3.6" fill="#86c2ee"/>`);
}
export function lightWavelengths() {
  const s = studio('lw'); const beams = [['#3f7fe0', 34, 30], ['#39b262', 80, 48], ['#ee3f34', 126, 92], ['#8e2b4f', 172, 120]];
  const beam = ([c, x, d]) => { const y = 54; const g = s.linear([[0, c, 0.85], [0.7, c, 0.4], [1, c, 0.04]]); return `<path d="M${x - 5} ${y}C${x - 8} ${y + d * 0.4} ${x - 15} ${y + d * 0.8} ${x - 9} ${y + d}Q${x} ${y + d + 7} ${x + 9} ${y + d}C${x + 15} ${y + d * 0.8} ${x + 8} ${y + d * 0.4} ${x + 5} ${y}Z" fill="${g}"/><path d="M${x} ${y}V${y + d * 0.8}" stroke="${lighter(c, 0.62)}" stroke-width="2" opacity="0.75" stroke-linecap="round"/>`; };
  const led = ([c, x]) => `<path d="M${x - 5} 30L${x - 5} 54H${x + 5}L${x + 5} 30Z" fill="${c}" fill-opacity="0.5"/>${plate(s, x - 13, 24, 26, 8, 2, '#8a97a3')}<path d="M${x - 9} 24V15A9 9 0 0 1 ${x + 9} 15V24Z" fill="${s.dome(c, { shine: 0.75 })}" stroke="${darker(c, 0.45)}" stroke-width="1.1"/>`;
  return art(242, 216, s, `<g transform="translate(0 10)">${skinBlock(s, 'lw', { hair: false, gland: false })}</g>${beams.map(beam).join('')}${beams.map(led).join('')}`);
}
/** Emitter and light detector as separate parts. */
export function ledPhotodiode(o = {}) {
  const s = studio('lp'); const c = '#e2443a'; const leg = (x, h) => tube([[x, 138], [x, 170], [x, h]], 5, '#b7c1ca', { edge: 0.8 });
  const rays = [[94, 62], [102, 84], [100, 106]].map(([x, y]) => arrow([[x, y], [x + 22, y], [x + 46, y]], c, 4, 13)).join('');
  return art(240, 214, s, `${leg(44, 206)}${leg(66, 196)}${`<path d="M24 136V66A31 34 0 0 1 86 66V136Z" fill="${s.radial([[0, '#ffd3cc'], [0.35, '#f2695e'], [1, '#a8231f']], { cx: 0.38, cy: 0.3, r: 0.8 })}" stroke="#7c1c1c" stroke-width="1.3"/>`}<path d="M34 60Q38 44 50 42" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/><path d="M40 134V100H52L60 112H70V134" fill="none" stroke="#7c1c1c" stroke-width="3.5" opacity="0.4"/>${plate(s, 17, 130, 76, 15, 5, c)}${rays}${leg(180, 196)}${leg(204, 196)}${plate(s, 156, 40, 72, 104, 8, '#53616e')}<rect x="168" y="54" width="48" height="76" rx="4" fill="${s.linear([[0, '#a8d3f2'], [0.5, '#4d82b4'], [1, '#274a70']], [0, 0, 1, 1])}" stroke="#1d3550" stroke-width="1.3"/><path d="M178 54V130M188 54V130M198 54V130M208 54V130" stroke="#d6e9f7" stroke-width="1.2" opacity="0.55"/><path d="M172 78L190 58" stroke="#ffffff" stroke-width="5" opacity="0.4" stroke-linecap="round"/>`);
}
const probe = (s) => `${tube([[112, 18], [132, 4], [168, 8], [206, 2]], 7, '#4d5965')}${plate(s, 92, 12, 40, 24, 8, '#8593a0')}<rect x="88" y="30" width="48" height="42" rx="7" fill="${s.linear([[0, '#9eabb7'], [0.25, '#f5f8fa'], [0.7, '#cfd8df'], [1, '#8b98a4']], [0, 0, 1, 0])}" stroke="#67737f" stroke-width="1.2"/>`;
/** Capacitance probe pressed on the surface: the field reaches only the outermost layer. */
export function corneometer() {
  const s = studio('cm'); const top = 92;
  const field = [8, 14, 20].map((r, i) => `<path d="M${112 - r} ${top}A${r} ${r * 0.72} 0 0 0 ${112 + r} ${top}" fill="none" stroke="#2f79b8" stroke-width="2.2" opacity="${1 - i * 0.22}"/>`).join('');
  return art(242, 216, s, `${skinBlock(s, 'cm', { top, dermis: 160, bottom: 208, deep: 22, hair: false, gland: false })}${probe(s)}<rect x="96" y="72" width="32" height="20" rx="2" fill="${s.linear([[0, '#d9a93f'], [0.3, '#f7dd92'], [1, '#ad7c22']], [0, 0, 1, 0])}" stroke="#7d5a16" stroke-width="1.1"/><path d="M101 88H123M101 84H123M101 80H123" stroke="#7d5a16" stroke-width="1" opacity="0.7"/>${field}`);
}
export function moistureMeter() {
  const s = studio('mm'); const top = 108; const waves = [16, 30, 44].map((r, i) => `<path d="M${104 - r} ${top + 2}A${r} ${r * 0.86} 0 0 0 ${104 + r} ${top + 2}" fill="none" stroke="#2f79b8" stroke-width="3" opacity="${0.9 - i * 0.2}"/>`).join('');
  return art(242, 222, s, `${skinBlock(s, 'mm', { top, dermis: 168, bottom: 214, deep: 22, hair: false, gland: false })}${waves}${`<path d="M84 80H124L132 ${top}H76Z" fill="${s.linear([[0, '#6d7b88'], [0.3, '#b6c1cb'], [1, '#54616d']], [0, 0, 1, 0])}" stroke="#3f4a55" stroke-width="1.2"/>`}${plate(s, 70, 4, 68, 80, 14, '#e6ecf0')}<rect x="79" y="13" width="50" height="34" rx="5" fill="#20303b"/><path d="M104 18C110 26 113 30 113 34A9 9 0 0 1 95 34C95 30 98 26 104 18Z" fill="#7cc0ee"/>${s.ball(104, 64, 8, 8, '#4fa08f')}`);
}
export function sweat() {
  const s = studio('sw'); const drop = (x, y, k) => s.shape(`M${x} ${y - 20 * k}C${x + 8 * k} ${y - 8 * k} ${x + 13 * k} ${y} ${x + 13 * k} ${y + 7 * k}A${13 * k} ${13 * k} 0 0 1 ${x - 13 * k} ${y + 7 * k}C${x - 13 * k} ${y} ${x - 8 * k} ${y - 8 * k} ${x} ${y - 20 * k}Z`, '#8cc6ee', { shine: 0.75 }); const top = 78;
  const gland = tube([[106, top + 1, 7], [109, top + 12, 6], [102, top + 22, 6], [109, top + 34, 6], [105, top + 56, 6], [106, top + 72, 8], [88, top + 80, 11], [90, top + 94, 11], [116, top + 92, 11], [128, top + 80, 11], [112, top + 72, 11], [94, top + 86, 11], [108, top + 104, 11], [130, top + 96, 11]], 9, '#6fa9d6');
  return art(242, 238, s, `${skinBlock(s, 'sw', { top, dermis: 168, bottom: 230, hair: false, gland: false, deep: 24 })}${gland}${drop(106, 60, 1)}${drop(58, 46, 0.72)}${drop(160, 38, 0.85)}`);
}

export const SOFT_SKIN = {
  'skin-layers': whole('sk1'), 'skin-dark': whole('sk2', { tone: TONE.dark }), 'skin-hydrated': whole('sk3', { water: 1, gland: false }), 'skin-dehydrated': whole('sk4', { water: 0.22, dry: true, gland: false }),
  'melanin-low': epidermis('mel1', TONE.light, 0.3), 'melanin-high': epidermis('mel2', '#a8734f', 1.5), capillaries, 'optical-path': opticalPath, 'light-wavelengths': lightWavelengths, 'led-photodiode': ledPhotodiode, corneometer, 'moisture-meter': moistureMeter, sweat,
};
