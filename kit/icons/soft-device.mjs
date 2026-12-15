/**
 * kit/icons/soft-device.mjs
 * A generic skin-worn sensor and its phone app. Invented for illustration: it does not show any real product, and the
 * order of parts is typical of wearables in general. The sensor is faceless: it has no screen, and results appear in the app.
 */
import { studio, lighter, darker, art, tube } from './soft.mjs';
import { box, podPaint, strapPaint } from './soft-studies.mjs';
import { figure } from './soft-human.mjs';

const f1 = (v) => Number(v.toFixed(1));
const CASE = '#7f8d9b'; const GOLD = '#dfb964';
const strapFill = strapPaint;
const dropPath = (x, y, k) => `M${x} ${f1(y - 20 * k)}C${f1(x + 8 * k)} ${f1(y - 8 * k)} ${f1(x + 13 * k)} ${y} ${f1(x + 13 * k)} ${f1(y + 7 * k)}A${f1(13 * k)} ${f1(13 * k)} 0 0 1 ${f1(x - 13 * k)} ${f1(y + 7 * k)}C${f1(x - 13 * k)} ${y} ${f1(x - 8 * k)} ${f1(y - 8 * k)} ${x} ${f1(y - 20 * k)}Z`;
/** Ring gauge around a droplet. part is how much of the ring is lit. */
const gauge = (s, x, y, r, part = 0.7, w = 7) => { const a = -Math.PI / 2 + part * 2 * Math.PI; return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#33485a" stroke-width="${w}"/><path d="M${x} ${y - r}A${r} ${r} 0 ${part > 0.5 ? 1 : 0} 1 ${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}" fill="none" stroke="#58b4ea" stroke-width="${w}" stroke-linecap="round"/><path d="${dropPath(x, y + r * 0.12, r / 34)}" fill="${s.dome('#7cc0ee', { shine: 0.75 })}"/>`; };
const strap = (s, cx, top, bottom, w, gap) => { const a = w / 2; const t = a * 0.8; return `<path d="M${cx - t} ${top}Q${cx} ${top - 7} ${cx + t} ${top}L${cx + a} ${gap[0]}H${cx - a}ZM${cx - a} ${gap[1]}H${cx + a}L${cx + t} ${bottom}Q${cx} ${bottom + 7} ${cx - t} ${bottom}Z" fill="${strapFill(s)}" stroke="#1d252d" stroke-width="1.3"/>`; };
const gloss = (d, o = 0.3) => `<path d="${d}" fill="#ffffff" opacity="${o}"/>`;

const weave = (top, bottom, w = 76) => `<path d="${Array.from({ length: Math.floor((bottom - top) / 5) }, (_, i) => `M${90 - w / 2} ${top + 4 + i * 5}H${90 + w / 2}`).join('')}" stroke="#93a0ac" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.42"/>`;
const bandBase = (s) => `${strap(s, 90, 8, 242, 86, [78, 172])}${weave(8, 68, 68)}${weave(184, 240, 68)}`;
/** The band closed in a loop, seen from slightly above: woven strap, plain pod, no screen. */
export function face() {
  const s = studio('wf'); const arc = (y) => `M18 ${y}A92 30 0 0 0 202 ${y}`; const side = (stops) => s.linear(stops, [0, 0, 1, 0]);
  const threads = [60, 67, 74, 81, 88, 95].map(arc).join('');
  return art(220, 166, s, `<path d="${arc(50)}V102A92 30 0 0 1 18 102Z" fill="${side([[0, '#242d35'], [0.2, '#55636f'], [0.45, '#71808d'], [0.75, '#485561'], [1, '#20282f']])}" stroke="#1a2128" stroke-width="1.6"/><path d="${threads}" fill="none" stroke="#a5b1bb" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.4"/><ellipse cx="110" cy="50" rx="92" ry="30" fill="${side([[0, '#62717e'], [0.5, '#8593a0'], [1, '#56646f']])}" stroke="#1a2128" stroke-width="1.6"/><ellipse cx="110" cy="50" rx="86" ry="25" fill="${s.linear([[0, '#4a5762'], [0.6, '#2b353e'], [1, '#1a2128']])}" stroke="#1a2128" stroke-width="1"/><path d="M76 76Q110 81 144 76Q154 75 154 85V125Q154 134 144 135Q110 140 76 135Q66 134 66 125V85Q66 75 76 76Z" fill="${podPaint(s)}" stroke="#1f272e" stroke-width="1.7"/><path d="M78 82Q110 87 142 82" fill="none" stroke="#e6ecf0" stroke-width="2.4" stroke-linecap="round" opacity="0.5"/>`);
}
/** Skin side: lights and detectors behind a round window, and two electrodes. */
export function underside() {
  const s = studio('wu'); const eye = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r + 2}" fill="#0f161c"/>${s.ball(x, y, r, r, c, { shine: 0.75, sw: 0.8 })}`;
  const detectors = [0, 90, 180, 270].map((a) => `<g transform="rotate(${a + 45} 90 125)"><rect x="80" y="93" width="20" height="13" rx="2.5" fill="${s.linear([[0, '#a8d3f2'], [0.5, '#4d82b4'], [1, '#274a70']], [0, 0, 1, 1])}" stroke="#16293c" stroke-width="1"/><path d="M86.5 93V106M93.5 93V106" stroke="#d6e9f7" stroke-width="0.8" opacity="0.6"/></g>`).join('');
  const arc = (d) => `<path d="${d}" fill="${s.linear([[0, '#f8e3a4'], [0.45, GOLD], [1, '#a97a25']])}" stroke="#7d5a16" stroke-width="1.2"/>`;
  return art(180, 250, s, `${bandBase(s)}${box(s, 35, 61, 110, 128, 34, CASE, { shade: 0.34 })}<g transform="translate(90 125) scale(0.8) translate(-90 -125)"><rect x="32" y="55" width="116" height="140" rx="34" fill="${s.linear([[0, '#46535f'], [1, '#232d36']])}" stroke="#1d252d" stroke-width="1"/>${arc('M44 94C52 78 68 71 90 71S128 78 136 94L128 97C120 86 108 80 90 80S60 86 52 97Z')}${arc('M44 156C52 172 68 179 90 179S128 172 136 156L128 153C120 164 108 170 90 170S60 164 52 153Z')}<circle cx="90" cy="125" r="38" fill="${s.radial([[0, '#42525f'], [0.75, '#18222a'], [1, '#0d1419']], { cx: 0.4, cy: 0.34, r: 0.75 })}" stroke="#9fb0be" stroke-width="1.8"/>${detectors}${eye(90, 117, 4.8, '#57c777')}${eye(82.5, 130, 4.8, '#e8483f')}${eye(97.5, 130, 4.8, '#8e4a63')}${gloss('M58 112C62 98 76 89 90 89C78 95 68 104 64 120C61 121 57 118 58 112Z', 0.22)}</g>`);
}
/** Parts in order, pulled apart: plain outer shell, battery, circuit board, sensor board, skin-side cover. */
export function exploded() {
  const s = studio('wx'); const iso = (x, y) => `matrix(0.866 0.42 -0.866 0.42 ${x} ${y})`; const A = 58;
  const slab = (y, t, c, top, o = {}) => { const a = o.a ?? A; const r = o.r ?? 24; const rect = (dy, fill, extra = '') => `<g transform="${iso(110, y + dy)}"><rect x="${-a}" y="${-a}" width="${2 * a}" height="${2 * a}" rx="${r}" fill="${fill}" ${extra}/></g>`; let out = rect(t, darker(c, 0.5), `stroke="${darker(c, 0.6)}" stroke-width="2.4"`); for (let k = t; k > 0; k -= 1.5) out += rect(k, mix2(c, k / t)); return `${out}${rect(0, s.linear([[0, lighter(c, 0.45)], [1, c]], [0, 0, 1, 1]), `stroke="${darker(c, 0.4)}" stroke-width="1.2"`)}<g transform="${iso(110, y)}">${top}</g>`; };
  const mix2 = (c, t) => darker(c, 0.2 + 0.16 * t);
  const sq = (x, y, w, h, c, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${darker(c, 0.45)}" stroke-width="1.2"/>`;
  const shell = `<rect x="-48" y="-48" width="96" height="96" rx="17" fill="none" stroke="#eef2f5" stroke-width="2.2" opacity="0.7"/><path d="M-38 10V-22Q-38 -38 -22 -38H10" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.55"/>`;
  const battery = `<rect x="-35" y="-35" width="70" height="70" rx="6" fill="none" stroke="#f4f7f9" stroke-width="2.5" opacity="0.8"/><path d="M8 -24L-13 5H1L-7 25L15 -5H1Z" fill="#f6d768" stroke="#8a6a22" stroke-width="1.2"/>`;
  const board = `<path d="M-46 -20H-20M-46 -8H-20M-46 4H-20M16 0H46M16 12H46M16 24H34V46M-6 18V46M6 18V46M-6 -46V-18M6 -46V-18" fill="none" stroke="#e6cf7a" stroke-width="2.2"/>${sq(-20, -18, 36, 36, '#2d3741')}${sq(26, -42, 18, 22, '#8593a0')}${sq(-44, 22, 24, 18, '#2d3741')}${sq(-42, -42, 16, 12, '#c9a45a')}`;
  const sensors = `${[[-14, -34], [-14, 22], [-42, -6], [14, -6]].map(([x, y]) => sq(x + (x === 14 ? 6 : 0), y, 24, 14, '#4d82b4')).join('')}${[['#57c777', -2, -11], ['#e8483f', -10, 5], ['#8e4a63', 8, 5]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${darker(c, 0.5)}" stroke-width="1.2"/><circle cx="${x - 2}" cy="${y - 2}" r="1.8" fill="#ffffff" opacity="0.8"/>`).join('')}`;
  const cover = `<circle r="30" fill="#1b262f" stroke="#c2ced8" stroke-width="2.5"/><circle r="30" fill="#7fb2d6" opacity="0.25"/>${sq(-34, -50, 68, 11, GOLD, 5)}${sq(-34, 39, 68, 11, GOLD, 5)}`;
  const axis = `<path d="M12 62V282M208 62V282" stroke="#9aa7b3" stroke-width="1.6" stroke-dasharray="3 5"/>`;
  return art(220, 346, s, `${axis}${slab(284, 10, '#7f8d9b', cover)}${slab(228, 5, '#3f7f63', sensors, { a: 50, r: 16 })}${slab(174, 5, '#3f8a68', board, { a: 50, r: 10 })}${slab(120, 12, '#8fa9c4', battery, { a: 44, r: 10 })}${slab(58, 10, '#8f9ca8', shell)}`);
}
const phone = (s, x, y, body) => `<g transform="translate(${x} ${y})">${box(s, 0, 0, 108, 214, 18, '#54616e', { shade: 0.4 })}<rect x="5" y="5" width="98" height="204" rx="14" fill="${s.linear([[0, '#fbfdfe'], [1, '#e6eef4']])}"/><rect x="38" y="9" width="32" height="7" rx="3.5" fill="#26313b"/>${body}</g>`;
const appScreen = (s) => `<rect x="12" y="24" width="84" height="84" rx="10" fill="#1d2a35"/>${gauge(s, 54, 66, 28, 0.7, 7)}<rect x="12" y="116" width="84" height="44" rx="8" fill="#ffffff" stroke="#cbd7e0" stroke-width="1"/><path d="M18 148C28 146 32 132 42 134S56 146 66 138S82 124 90 128V154H18Z" fill="#58b4ea" opacity="0.28"/><path d="M18 148C28 146 32 132 42 134S56 146 66 138S82 124 90 128" fill="none" stroke="#2f8ac6" stroke-width="2.6" stroke-linecap="round"/>${[[12, '#e2574c', 'M22 187c-8 -6 -5 -12 0 -8c5 -4 8 2 0 8Z'], [41, '#d99a3a', 'M54 176v8M54 188a3 3 0 1 0 0.1 0'], [70, '#4fa08f', 'M76 184h4l3 -6 4 10 3 -4']].map(([x, c, d]) => `<rect x="${x}" y="168" width="26" height="30" rx="7" fill="${lighter(c, 0.78)}"/><g transform="translate(${x === 12 ? 3 : 0} 0)"><path d="${d}" fill="${x === 12 ? c : 'none'}" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}`;
export function phoneApp() { const s = studio('wp'); return art(124, 230, s, phone(s, 8, 8, appScreen(s))); }
export function sync() {
  const s = studio('wy'); const waves = [12, 22, 32].map((r, i) => `<path d="M${106 + r * 0.7} ${122 - r}A${r * 1.1} ${r * 1.1} 0 0 1 ${106 + r * 0.7} ${122 + r}" fill="none" stroke="#4a9fd0" stroke-width="4.5" stroke-linecap="round" opacity="${1 - i * 0.22}"/>`).join('');
  const f = face(); return art(262, 236, s, `<g transform="translate(-8 78) scale(0.56)">${f.inner}</g>${waves}${phone(s, 146, 12, appScreen(s))}`);
}
/** Small sensor on a strap of width w; ring marks the place. */
export const miniBand = (s, x, y, w, r, ring = true, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${ring ? `<circle r="${w * 0.95}" fill="#58b4ea" fill-opacity="0.18" stroke="#2f8ac6" stroke-width="2.2" stroke-dasharray="6 4"/>` : ''}<rect x="${-w / 2}" y="-5" width="${w}" height="10" rx="2" fill="${strapFill(s)}" stroke="#1d252d" stroke-width="1"/><rect x="-7.5" y="-8" width="15" height="16" rx="5" fill="${podPaint(s)}" stroke="#333e48" stroke-width="1"/></g>`;
/** Standing adult with the sensor at three places. */
export function bodySites() {
  const s = studio('wz'); s.name = 'wz'; return art(190, 412, s, `<g transform="translate(95 6)">${figure(s, { key: 'a', sex: 'n', shirt: '#8fa9c4' })}${miniBand(s, 47.5, 137, 21, -6)}${miniBand(s, -57, 216, 16, 6)}${miniBand(s, 18.5, 262, 34, 0)}</g>`);
}
export const SOFT_DEVICE = { 'wearable-band': underside, 'wearable-outer': face, 'wearable-exploded': exploded, 'phone-app': phoneApp, 'wearable-sync': sync, 'wearable-body-sites': bodySites };
