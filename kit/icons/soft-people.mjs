/**
 * kit/icons/soft-people.mjs
 * Softly shaded people, arms and hands for human studies. Drawings, not to scale.
 */
import { tube, studio, smooth, darker, art, arrow } from './soft.mjs';
import { box, can } from './soft-studies.mjs';
import { profile, reach, forearm } from './soft-profile.mjs';
import { figure, SKINS } from './soft-human.mjs';

const SKIN = '#dfae8e'; const put = (x, y, k, b) => `<g transform="translate(${x} ${y}) scale(${k})">${b}</g>`;
const droplet = (s, x, y, k, c = '#8cc6ee') => s.shape(`M${x} ${y - 20 * k}C${x + 8 * k} ${y - 8 * k} ${x + 13 * k} ${y} ${x + 13 * k} ${y + 7 * k}A${13 * k} ${13 * k} 0 0 1 ${x - 13 * k} ${y + 7 * k}C${x - 13 * k} ${y} ${x - 8 * k} ${y - 8 * k} ${x} ${y - 20 * k}Z`, c, { shine: 0.75 });

/** Standing figure placed with its feet at y and its middle at x. */
const stand = (s, key, x, y, k, o) => put(x, y - 400 * k, k, figure(s, { key, ...o }));
const named = (id) => { const s = studio(id); s.name = id; return s; };
export function participants() {
  const s = named('ps');
  return art(250, 240, s, `${stand(s, 'a', 62, 222, 0.53, { sex: 'f', skin: SKINS.deep, hair: '#241a17', style: 'curls', shirt: '#d0a24e' })}${stand(s, 'b', 190, 222, 0.53, { sex: 'm', age: 'older', hair: '#c9cdd1', style: 'crop', skin: SKINS.tan, shirt: '#8a9a6f' })}${stand(s, 'c', 126, 236, 0.56, { sex: 'm', weight: 0.6 })}`);
}
export function weightLoss(o = {}) {
  const s = named('wl'); const who = { sex: 'f', style: 'ponytail', hair: '#6d4630', shirt: '#6f94bf' };
  return art(300, 240, s, `${stand(s, 'a', 76, 236, 0.57, { ...who, weight: 2 })}${arrow([[152, 122], [172, 122], [196, 122]], o.line ?? '#3d4852', 6, 18)}${stand(s, 'b', 246, 236, 0.57, { ...who, weight: 0.35 })}`);
}
export function dehydration(o = {}) {
  const s = named('dh'); const drop = 'M180 78C196 104 212 122 212 146A32 32 0 0 1 148 146C148 122 164 104 180 78Z';
  return art(230, 240, s, `${stand(s, 'a', 64, 236, 0.57, { sex: 'n', shirt: '#c9a37a' })}<clipPath id="soft-dh-c"><rect x="130" y="148" width="100" height="60"/></clipPath><path d="${drop}" fill="#e7f1f8" fill-opacity="0.7"/><path clip-path="url(#soft-dh-c)" d="${drop}" fill="${s.linear([[0, '#a6d3f2'], [1, '#5b9fd3']])}"/><path d="${drop}" fill="none" stroke="#5c88a8" stroke-width="2.4"/>${arrow([[180, 18], [180, 40], [180, 64]], '#cf544c', 7, 19)}`);
}
export const participant = () => { const s = named('pa'); return art(140, 240, s, stand(s, 'a', 70, 236, 0.57, { sex: 'n', shirt: '#6f94bf' })); };
export function bodyComposition() {
  const s = named('bc');
  return art(230, 244, s, `${box(s, 16, 222, 188, 16, 8, '#8593a0')}${box(s, 168, 60, 15, 164, 5, '#c3ccd5', { across: true })}${stand(s, 'a', 78, 222, 0.52, { sex: 'f', hair: '#3a2a22', style: 'bun', skin: SKINS.tan, shirt: '#7aa58a' })}${tube([[176, 118], [150, 132], [118, 146]], 7, '#4d5965')}${tube([[128, 142], [116, 147], [106, 152]], 10, '#e0b65c')}${box(s, 132, 16, 88, 52, 8, '#5d6b78')}<rect x="139" y="23" width="74" height="38" rx="4" fill="#20303b"/><path d="M146 32H186M146 42H202M146 52H174" stroke="#8fe0c4" stroke-width="4" stroke-linecap="round"/>`);
}
export function ivInfusion() {
  const s = studio('iv');
  return art(246, 250, s, `${put(0, 64, 1, forearm(s, 0))}<path d="M46 20V8H74" fill="none" stroke="#8593a0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${box(s, 22, 18, 50, 68, 9, '#d7e9f4', { shade: 0.14 })}<path d="M25 46H69V76Q69 83 62 83H32Q25 83 25 76Z" fill="${s.linear([[0, '#b7dbf1'], [1, '#7fb5da']])}"/><rect x="31" y="52" width="32" height="18" rx="2" fill="#ffffff" stroke="#9fb0bd" stroke-width="0.8"/><path d="M35 58H58M35 64H52" stroke="#7f8f9c" stroke-width="1.8"/>${can(s, 42, 88, 10, 18, '#cfe4f1', { e: 2.5, a: 0.9 })}<path d="M47 108C47 146 100 98 114 140C118 152 116 162 120 172" fill="none" stroke="#7fa9c6" stroke-width="3.2" stroke-linecap="round"/>${`<rect x="112" y="173" width="30" height="22" rx="5" fill="#ffffff" fill-opacity="0.9" stroke="#a9b7c2" stroke-width="1"/>`}${tube([[119, 170], [124, 179], [133, 183]], 6, '#5fa79f')}${tube([[133, 183], [141, 185], [150, 185]], 2.6, '#c3ccd5', { edge: 0.6 })}`);
}
export function bloodDraw() {
  const s = studio('bd');
  return art(246, 220, s, `${put(0, 24, 1, forearm(s, 0))}<path d="M30 150C54 144 76 148 100 145" fill="none" stroke="#7d9cc4" stroke-width="5" stroke-linecap="round" opacity="0.7"/>${box(s, 8, 114, 13, 60, 5, '#5f86b3', { across: true })}<g transform="translate(86 148) rotate(-38) scale(0.74)">${tube([[-8, 0], [14, 0], [26, 0]], 2.6, '#c3ccd5', { edge: 0.6 })}${box(s, 24, -9, 18, 18, 4, '#5fa79f')}${box(s, 40, -14, 70, 28, 6, '#e4eef4', { shade: 0.16 })}<rect x="46" y="-9" width="46" height="18" rx="4" fill="${s.linear([[0, '#d96a60'], [0.5, '#b8383a'], [1, '#8b2629']])}"/>${box(s, 104, -11, 20, 22, 5, '#8a6fb0')}</g>`);
}
export function skinResistance() {
  const s = studio('sr');
  const pad = (x, y) => box(s, x, y, 13, 14, 3, '#8391a0') + `<rect x="${x + 3.5}" y="${y + 3.5}" width="6" height="7" rx="1.5" fill="#e0b65c"/>`;
  return art(250, 200, s, `${forearm(s, -8)}<path d="M212 99C208 52 160 44 120 26M223 110C238 58 170 26 130 12" fill="none" stroke="#4d5965" stroke-width="3" stroke-linecap="round"/>${pad(207, 97)}${pad(212, 110)}`);
}
export function coreTemperature() {
  const s = studio('ct'); const half = (d) => (x) => 120 + d * x; const soft = darker(SKIN, 0.28);
  const side = (d) => { const X = half(d); return `C${X(19)} 30 ${X(22)} 42 ${X(38)} 48C${X(62)} 54 ${X(86)} 56 ${X(98)} 76C${X(110)} 98 ${X(112)} 140 ${X(114)} 176`; };
  const body = `M101 4H139${side(1)}L208 176C206 150 202 132 194 118C190 150 188 190 190 232H50C52 190 50 150 46 118C38 132 34 150 32 176H6C8 140 10 98 22 76C34 56 58 54 82 48C98 42 101 30 101 4Z`;
  const lines = `<path d="M120 96V206M74 92C88 112 104 112 118 100M166 92C152 112 136 112 122 100M92 212C104 206 136 206 148 212" fill="none" stroke="${soft}" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>`;
  return art(240, 240, s, `${s.shape(body, SKIN, { shade: 0.2, shine: 0.42, sw: 1.6 })}${lines}<path d="M47 128Q120 146 193 128V150Q120 168 47 150Z" fill="${s.linear([[0, '#2d3741'], [0.3, '#6b7a88'], [0.6, '#4a5763'], [1, '#232c35']], [0, 0, 1, 0])}" stroke="#1d252d" stroke-width="1.3"/>${box(s, 99, 124, 42, 44, 10, '#eef2f5', { shade: 0.16 })}<path d="M116 134a4.500 4.500 0 0 1 9 0v12a7.500 7.500 0 1 1 -9 0Z" fill="#ffffff" stroke="#66727e" stroke-width="1.6"/><path d="M120.500 138V150" stroke="#d1453f" stroke-width="4"/><circle cx="120.500" cy="152" r="4.800" fill="#d1453f"/>`);
}
export function exercise() {
  const s = named('ex'); const deck = `${box(s, 12, 208, 190, 18, 9, '#5d6b78')}<rect x="22" y="206" width="164" height="6" rx="3" fill="#2f3942"/>${tube([[194, 212], [204, 150], [212, 92]], 8, '#aab6c1')}${tube([[212, 100], [196, 97], [184, 98]], 6, '#4d5965')}${box(s, 192, 70, 42, 26, 6, '#5d6b78')}<rect x="198" y="75" width="30" height="15" rx="3" fill="#20303b"/><path d="M201 83h6l3 -5 4 9 3 -5h8" fill="none" stroke="#8fe0c4" stroke-width="2" stroke-linejoin="round"/>`;
  return art(244, 232, s, `${deck}<g transform="translate(92 18) rotate(5) scale(0.485)">${profile(s, 'p', { shirt: '#7f9fc4', shoe: '#cf6a52', farArm: reach([76, 124], 1, { fist: true }), arm: { elbow: [-22, 151], wrist: [26, 178], fist: true }, leg: { knee: [66, 284], ankle: [62, 368], foot: -8 }, farLeg: { knee: [12, 300], ankle: [-62, 324], foot: 78 } })}</g>`);
}
export const SOFT_PEOPLE = { participant, participants, 'body-composition': bodyComposition, 'weight-loss': weightLoss, dehydration, 'iv-infusion': ivInfusion, 'blood-draw': bloodDraw, 'skin-resistance': skinResistance, 'core-temperature': coreTemperature, exercise };
