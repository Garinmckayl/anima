/**
 * kit/icons/soft-scenes.mjs
 * People taking part in a hydration study, and the steps of a study. Generic people and a generic sensor; not to scale.
 */
import { tube, studio, lighter, darker, art, arrow, form } from './soft.mjs';
import { box, can, limb } from './soft-studies.mjs';
import { figure, SKINS } from './soft-human.mjs';
import { lying, pillow } from './soft-batch.mjs';
import { profile, reach, sideArm, crop } from './soft-profile.mjs';
import { miniBand } from './soft-device.mjs';
const f1 = (v) => Number(v.toFixed(1));
const roundBox = (x, y, w, h, r) => `M${f1(x + r)} ${f1(y)}H${f1(x + w - r)}A${r} ${r} 0 0 1 ${f1(x + w)} ${f1(y + r)}V${f1(y + h - r)}A${r} ${r} 0 0 1 ${f1(x + w - r)} ${f1(y + h)}H${f1(x + r)}A${r} ${r} 0 0 1 ${f1(x)} ${f1(y + h - r)}V${f1(y + r)}A${r} ${r} 0 0 1 ${f1(x + r)} ${f1(y)}Z`;

const SKIN = '#e6b696'; const named = (id) => { const s = studio(id); s.name = id; return s; };
const put = (x, y, k, b, r = 0) => `<g transform="translate(${x} ${y})${r ? ` rotate(${r})` : ''} scale(${k})">${b}</g>`;
const stand = (s, key, x, y, k, o) => put(x, y - 400 * k, k, figure(s, { key, ...o }));

export function drinking() {
  const s = named('dk');
  const glass = `<g transform="translate(50 44.5) rotate(-24)"><path d="M0 -10L31 -8V8L0 10Z" fill="${s.linear([[0, '#f2f9fd', 0.9], [1, '#b5d5e7', 0.85]])}"/><path d="M0 9.600L9 -2.500L30.500 -7V7.600Z" fill="${s.linear([[0, '#b3dbf3'], [1, '#6cb0de']])}"/><path d="M0 -10L31 -8Q32.500 0 31 8L0 10" fill="none" stroke="#7fa3ba" stroke-width="1.2" stroke-linejoin="round"/><ellipse rx="2.2" ry="10" fill="#eaf5fb" fill-opacity="0.5" stroke="#7fa3ba" stroke-width="1.1"/><path d="M6 -7L26 -5.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/></g>`;
  return art(220, 264, s, `<g transform="translate(40 18) scale(1.5)">${crop('dk', -10, -10, 120, 170, profile(s, 'p', { wear: 'bust', hair: '#3f2d25', headTilt: -12, between: glass, arm: reach([72, 58], 1, { fist: true, hand: -104 }), armFlip: -1 }))}</g>`);
}
export function weighIn() {
  const s = named('wi');
  return art(170, 250, s, `<path d="M28 222L40 208H130L142 222Z" fill="${s.linear([[0, '#eef3f6'], [1, '#c7d1da']])}" stroke="#7d8a96" stroke-width="1.3"/>${stand(s, 'a', 85, 219, 0.52, { sex: 'm', skin: SKINS.brown, hair: '#241a17', style: 'crop', shirt: '#7aa58a' })}${box(s, 26, 221, 118, 20, 6, '#aab6c1')}<rect x="62" y="225" width="46" height="12" rx="3" fill="#20303b"/><path d="M69 231H85M90 231H101" stroke="#8fe0c4" stroke-width="3.2" stroke-linecap="round"/>`);
}
export function infusionLying() {
  const s = named('il');
  return art(270, 222, s, `${tube([[30, 22], [30, 110], [30, 196]], 5, '#aab6c1')}${tube([[14, 24], [22, 17], [30, 22], [40, 17], [48, 24]], 4, '#aab6c1')}${box(s, 10, 194, 42, 8, 4, '#8593a0')}${box(s, 30, 30, 36, 50, 8, '#d9eaf4', { shade: 0.14 })}<path d="M32 46H64V72Q64 78 58 78H38Q32 78 32 72Z" fill="${s.linear([[0, '#b7dbf1'], [1, '#7fb5da']])}"/><rect x="38" y="50" width="20" height="13" rx="2" fill="#ffffff" stroke="#9fb0bd" stroke-width="0.8"/><path d="M41 54H55M41 58.5H51" stroke="#7f8f9c" stroke-width="1.4"/>${can(s, 44, 80, 8, 14, '#cfe4f1', { e: 2, a: 0.9 })}<path d="M48 95C50 128 84 78 118 92C146 104 150 118 152 134" fill="none" stroke="#6f9fc0" stroke-width="2.8" stroke-linecap="round"/>${box(s, 64, 176, 13, 30, 3, '#8593a0')}${box(s, 236, 176, 13, 30, 3, '#8593a0')}${box(s, 46, 156, 218, 22, 8, '#c3ccd5')}${pillow(s, 54, 156)}${put(58, 154, 1, lying(s, 'il', { shirt: '#8fa9c4' }))}<rect x="151" y="138.5" width="13" height="7.5" rx="2.5" fill="#ffffff" stroke="#a9b7c2" stroke-width="0.9" transform="rotate(4 153 141)"/>${tube([[152, 134], [155, 139], [160, 142]], 3.2, '#5fa79f', { edge: 0.7 })}${miniBand(s, 124, 144, 15, 90, false, 0.8)}`);
}
export function sleeping() {
  const s = named('sl'); const star = (x, y, k) => `<path d="M${x} ${y - 6 * k}L${x + 1.7 * k} ${y - 1.7 * k}L${x + 6 * k} ${y}L${x + 1.7 * k} ${y + 1.7 * k}L${x} ${y + 6 * k}L${x - 1.7 * k} ${y + 1.7 * k}L${x - 6 * k} ${y}L${x - 1.7 * k} ${y - 1.7 * k}Z" fill="#f2cf6a" stroke="#b58a2a" stroke-width="0.7"/>`;
  const quilt = 'M92 136C92 118 104 110 122 108C150 104 196 112 232 114C248 116 254 128 254 156H92Z';
  return art(270, 212, s, `${s.shape('M196 18A32 32 0 1 0 228 62A26 26 0 0 1 196 18Z', '#f4d77c', { shade: 0.16 })}${star(150, 30, 1.1)}${star(120, 58, 0.8)}${star(246, 24, 0.8)}${box(s, 8, 92, 16, 110, 6, '#a9774c')}${box(s, 246, 128, 14, 74, 6, '#a9774c')}${box(s, 18, 168, 234, 16, 4, '#b98558')}${box(s, 20, 148, 230, 24, 8, '#eef1f4', { shade: 0.14 })}${s.shape('M28 136C40 126 74 128 84 136C88 144 86 152 78 153H34C26 152 24 142 28 136Z', '#ffffff', { shade: 0.12 })}${put(30, 146, 1, lying(s, 'sl', { shirt: '#b7c6d6' }))}${form('sl-q', quilt, '#7f97c4', { depth: 13, sw: 1.4, extra: '<path d="M120 100C128 124 126 140 122 160M156 100C162 126 160 142 156 160M192 100C198 126 196 144 192 160M226 104C230 126 230 144 226 160" fill="none" stroke="#5f77a6" stroke-width="1.4" opacity="0.6"/>' })}<path d="M92 137C94 124 104 116 122 113" fill="none" stroke="#dfe7f3" stroke-width="7" stroke-linecap="round"/><g transform="translate(30 146) scale(0.53) rotate(-90)">${sideArm(s, 'sl-arm', { elbow: [44, 164], wrist: [47, 220] }, { shirt: '#b7c6d6' })}</g>${miniBand(s, 141, 121.5, 13, 88, false, 0.8)}`);
}
/** Infrared sauna: the cabinet holds the body, with the head, neck and arms outside; a band on the wrist. */
export const saunaBand = () => {
  const s = named('sb'); const K = 0.6; const P = (x, y) => [f1(72 + x * K), f1(12 + y * K)];
  const WALL = '#cfd6dc';
  const glow = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${s.linear([[0, '#ffd0a0'], [0.45, '#f06a3a'], [1, '#b8322a']], w > h ? [0, 0, 0, 1] : [0, 0, 1, 0])}" stroke="#8e2a22" stroke-width="1.4"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="3" fill="none" stroke="#ffe3c4" stroke-width="1.2" opacity="0.7"/>`;
  const wave = (x, y, dx, dy) => { const L = Math.hypot(dx, dy); const a = (Math.atan2(dy, dx) * 180) / Math.PI; return `<g transform="translate(${x} ${y}) rotate(${f1(a)})"><path d="M0 0q${f1(L / 8)} -5 ${f1(L / 4)} 0t${f1(L / 4)} 0t${f1(L / 4)} 0" fill="none" stroke="#e0452f" stroke-width="3" stroke-linecap="round"/><path d="M${f1(L - 2)} -5L${f1(L + 7)} 0L${f1(L - 2)} 5Z" fill="#e0452f"/></g>`; };
  const back = `<path d="${roundBox(-30, 104, 200, 218, 14)}" fill="${s.linear([[0, '#e9edf0'], [1, '#c3ccd4']])}" stroke="#7f8b96" stroke-width="2"/>${glow(-24, 124, 13, 150)}${glow(64, 150, 98, 13)}${glow(64, 244, 98, 13)}`;
  const person = profile(s, 'p', { wear: 'towel', arm: { elbow: [64, 97], wrist: [114, 91] }, farArm: { elbow: [72, 92], wrist: [122, 85] }, leg: { knee: [114, 214], ankle: [118, 300], foot: 0 }, over: miniBand(s, 104, 92, 15, 84, false, 1.25) });
  const front = `<path d="${roundBox(-30, 104, 200, 218, 14)}" fill="${WALL}" fill-opacity="0.62" stroke="#6f7b86" stroke-width="2.4"/><path d="M-22 112V300" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  const rest = `<path d="${roundBox(58, 98, 108, 10, 5)}" fill="${s.linear([[0, '#9aa6b1'], [1, '#5f6b76']])}" stroke="#4a5560" stroke-width="1.4"/>`;
  const towel = `<path d="M-8 100C4 90 40 90 52 100L54 110C40 104 4 104 -10 110Z" fill="${s.linear([[0, '#ffffff'], [1, '#dfe3e6']])}" stroke="#9aa4ad" stroke-width="1.2"/>`;
  const control = `<g transform="translate(${P(128, 126).join(' ')})">${box(s, 0, 0, 30, 20, 4, '#3d4852')}<text x="15" y="14.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="11" font-weight="700" fill="#ff8a5c">IR</text></g>`;
  const heat = [wave(...P(-6, 150), 30, 4), wave(...P(-6, 210), 30, -2), wave(...P(110, 172), -6, 26), wave(...P(110, 238), -6, -24)].join('');
  return art(240, 214, s, `<ellipse cx="${P(70, 322)[0]}" cy="${P(70, 322)[1] + 1}" rx="70" ry="5" fill="#000000" opacity="0.12"/><g transform="translate(72 12) scale(${K})">${back}${rest}${person}${front}${towel}</g>${heat}${control}`);
};

// Study steps
const bust = (s, key, x, y, k, o) => `<clipPath id="soft-${s.name}-${key}c"><rect x="-70" y="-20" width="140" height="136"/></clipPath><g transform="translate(${x} ${y}) scale(${k})"><g clip-path="url(#soft-${s.name}-${key}c)">${figure(s, { key, ...o })}</g></g>`;
const CAST = [{ sex: 'f', shirt: '#b5788c' }, { sex: 'm', skin: SKINS.brown, hair: '#241a17', style: 'crop', shirt: '#d0a24e' }, { sex: 'n', skin: SKINS.deep, hair: '#201815', style: 'curls', shirt: '#7aa58a' }, { sex: 'm', age: 'older', hair: '#c9cdd1', style: 'thinning', shirt: '#6f94bf' }, { sex: 'f', weight: 1, skin: SKINS.tan, hair: '#3a2a22', style: 'bun', shirt: '#8f7fb8' }];
export function recruitment() {
  const s = named('rq'); const c = '#4fa08f';
  return art(240, 240, s, `${bust(s, 'a', 60, 12, 0.72, CAST[0])}${bust(s, 'b', 182, 12, 0.72, CAST[1])}${bust(s, 'c', 121, 4, 0.8, CAST[2])}<path d="M14 92H226L146 170V216L94 232V170Z" fill="${s.linear([[0, darker(c, 0.16)], [0.3, lighter(c, 0.42)], [0.6, c], [1, darker(c, 0.3)]], [0, 0, 1, 0])}" stroke="${darker(c, 0.5)}" stroke-width="1.5" stroke-linejoin="round"/>${box(s, 8, 84, 224, 17, 8, lighter(c, 0.16))}`);
}
export function allocation(o = {}) {
  const s = named('al2'); const ink = o.line ?? '#3d4852'; const arm = (y, c, letter, key, who) => `${box(s, 138, y, 96, 102, 12, lighter(c, 0.62), { shine: 0.5, shade: 0.06 })}${stand(s, key, 208, y + 97, 0.225, { ...who, shirt: c })}${stand(s, `${key}2`, 180, y + 97, 0.225, { ...CAST[key === 'a' ? 2 : 0], shirt: c })}<circle cx="156" cy="${y + 20}" r="13" fill="${c}" stroke="${darker(c, 0.4)}" stroke-width="1.2"/><text x="156" y="${y + 26}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700" fill="#ffffff">${letter}</text>`;
  return art(242, 232, s, `${stand(s, 'p', 42, 188, 0.36, CAST[3])}${arrow([[78, 112], [100, 92], [130, 66]], ink, 5, 15)}${arrow([[78, 120], [100, 140], [130, 166]], ink, 5, 15)}${arm(8, '#3f8f86', 'A', 'a', CAST[1])}${arm(122, '#d0803f', 'B', 'b', CAST[4])}`);
}
export function consent() {
  const s = named('cs'); const row = (y, w) => `<path d="M72 ${y}H${72 + w}" stroke="#a9b7c3" stroke-width="5" stroke-linecap="round"/>`; const tick = (y) => `<rect x="46" y="${y - 8}" width="16" height="16" rx="3" fill="#ffffff" stroke="#7d8a96" stroke-width="1.5"/><path d="M49 ${y}l4 4.5l8 -10" fill="none" stroke="#3f9a5b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  return art(220, 244, s, `${box(s, 18, 18, 160, 218, 12, '#b98558', { shade: 0.24 })}<rect x="30" y="34" width="136" height="192" rx="3" fill="${s.linear([[0, '#ffffff'], [1, '#e9eef2']])}" stroke="#a9b4be" stroke-width="1"/>${box(s, 66, 8, 64, 26, 7, '#8593a0')}${s.ball(98, 15, 5, 5, '#c3ccd5')}<path d="M46 56H126" stroke="#5f7285" stroke-width="7" stroke-linecap="round"/>${tick(82)}${row(82, 78)}${tick(108)}${row(108, 64)}${tick(134)}${row(134, 74)}<path d="M46 202H146" stroke="#7d8a96" stroke-width="1.6"/><path d="M50 196C56 174 66 174 62 190S72 200 78 184S90 180 88 192S100 198 108 188" fill="none" stroke="#2f5f9e" stroke-width="3" stroke-linecap="round"/><g transform="translate(110 188) rotate(-48)"><path d="M0 0L16 -7V7Z" fill="#e9d2ae" stroke="#7d6240" stroke-width="1"/><path d="M0 0L6 -2.6V2.6Z" fill="#26313b"/>${box(s, 16, -7, 74, 14, 2, '#3f6fae')}${box(s, 86, -7, 16, 14, 4, '#c3ccd5')}</g>`);
}
export function calendar() {
  const s = named('cl'); const days = Array.from({ length: 20 }, (_, i) => { const x = 34 + (i % 5) * 35; const y = 92 + Math.floor(i / 5) * 31; const c = { 6: '#58a1d8', 8: '#58a1d8', 12: '#e0a94e', 17: '#4fa08f' }[i]; return `<rect x="${x}" y="${y}" width="27" height="23" rx="5" fill="${c ? s.dome(c) : '#dfe6ec'}" stroke="${c ? darker(c, 0.4) : '#b7c3cd'}" stroke-width="1"/>`; }).join('');
  return art(240, 236, s, `${box(s, 16, 30, 208, 196, 16, '#f2f5f7', { shade: 0.14 })}<path d="M16 76V46Q16 30 32 30H208Q224 30 224 46V76Z" fill="${s.linear([[0, '#e27a6e'], [1, '#b93f3c']])}" stroke="#7c2a2a" stroke-width="1.2"/>${[70, 170].map((x) => `${s.ball(x, 52, 8, 8, '#7c2a2a')}${tube([[x, 14], [x, 34], [x, 52]], 8, '#c3ccd5')}`).join('')}${days}`);
}
export function stopwatch() {
  const s = named('st'); const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M120 62V${i % 3 ? 70 : 76}" transform="rotate(${i * 30} 120 138)" stroke="#5f6f7d" stroke-width="${i % 3 ? 2.4 : 4}" stroke-linecap="round"/>`).join('');
  return art(240, 244, s, `${box(s, 106, 20, 28, 30, 4, '#8593a0', { across: true })}${box(s, 94, 8, 52, 18, 7, '#aab6c1')}<g transform="rotate(42 120 138)">${box(s, 111, 24, 18, 20, 5, '#8593a0')}</g><circle cx="120" cy="138" r="98" fill="${s.linear([[0, '#dbe3e9'], [0.5, '#93a1ae'], [1, '#5f6d7a']], [0, 0, 1, 1])}" stroke="#4a5661" stroke-width="1.5"/><circle cx="120" cy="138" r="82" fill="${s.radial([[0, '#ffffff'], [1, '#e2e9ee']])}" stroke="#6f7d8a" stroke-width="1.5"/><path d="M120 138V72A66 66 0 0 1 177.2 171Z" fill="#58b4ea" opacity="0.4"/>${ticks}${tube([[120, 138, 5], [146, 153, 4], [174, 169, 2.5]], 4, '#d2473f', { edge: 0.7 })}${s.ball(120, 138, 8, 8, '#5f6d7a')}`);
}
export const SOFT_SCENES = { drinking, 'weigh-in': weighIn, 'iv-infusion-lying': infusionLying, sleeping, 'sauna-wearable': saunaBand, recruitment, allocation, consent, calendar, stopwatch };
