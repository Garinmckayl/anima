/**
 * kit/icons/soft-studies.mjs
 * Softly shaded icons for muscle work, respirometry, mouse studies, wearables and hydration. Drawings, not to scale.
 */
import { tube, smooth, studio, lighter, darker, art } from './soft.mjs';
import { mito } from './soft-kidney.mjs';
import { mouseArt, COAT, onDark } from './soft-organs.mjs';
import { profile, forearm, forearmHalf } from './soft-profile.mjs';

const SKIN = '#dfae8e'; const STEEL = '#c3ccd5'; const DARK = '#4d5965'; const RED = '#c9504a'; const WATER = '#a9d0ea';
export const limb = (pts, w = 20, c = SKIN, o = {}) => tube(pts, w, c, { shade: 0.2, shine: 0.42, edge: 1.2, ...o });
export const box = (s, x, y, w, h, r, c, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${s.linear([[0, lighter(c, o.shine ?? 0.5)], [0.45, c], [1, darker(c, o.shade ?? 0.2)]], o.across ? [0, 0, 1, 0] : [0, 0, 0, 1])}" stroke="${darker(c, 0.5)}" stroke-width="${o.sw ?? 1.2}"/>`;
/** Metal or glass cylinder wall: light band on the left, darker right edge. */
const round = (s, c, a) => s.linear([[0, darker(c, 0.22), a], [0.22, lighter(c, 0.65), a], [0.55, c, a], [1, darker(c, 0.32), a]], [0, 0, 1, 0]);
export const can = (s, x, y, w, h, c, { e = 7, a } = {}) => `<path d="M${x} ${y}V${y + h}A${w / 2} ${e} 0 0 0 ${x + w} ${y + h}V${y}Z" fill="${round(s, c, a)}" stroke="${darker(c, 0.45)}" stroke-width="1.2"/>`;
export const lid = (x, y, w, c, e = 7) => `<ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${e}" fill="${c}" stroke="${darker(c, 0.45)}" stroke-width="1.2"/>`;
export const pulse = (x, y, w, c = '#8fe0c4', sw = 2.2) => `<path d="M${x} ${y}h${w * 0.28}l${w * 0.09} ${-w * 0.2}l${w * 0.14} ${w * 0.42}l${w * 0.12} ${-w * 0.3}l${w * 0.07} ${w * 0.08}H${x + w}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const mouse = (s, x, y, k, t) => `<g transform="translate(${x} ${y}) scale(${k})">${mouseArt(s, COAT.black, { dark: onDark(t) })}</g>`;

export function muscleBiopsy() {
  const s = studio('mb');
  const layer = (y, h, stops) => `<path d="M6 ${y + 8}C60 ${y - 6} 180 ${y - 6} 234 ${y + 8}V${y + h + 8}C180 ${y + h - 6} 60 ${y + h - 6} 6 ${y + h + 8}Z" fill="${s.linear(stops)}" stroke="#8c5548" stroke-width="1"/>`;
  const fat = Array.from({ length: 13 }, (_, i) => { const x = 16 + i * 17.4; const bow = -12 * Math.sin((Math.PI * x) / 240); return s.ball(x, 133 + bow + (i % 2) * 4, 9.5, 7.6, '#f3d488', { sw: 0.8, shade: 0.14 }); }).join('');
  const fibres = Array.from({ length: 6 }, (_, i) => `<path d="M7 ${166 + i * 10}C60 ${152 + i * 10} 180 ${152 + i * 10} 233 ${166 + i * 10}" fill="none" stroke="${i % 2 ? '#e58a80' : '#8e2f30'}" stroke-width="1.5" opacity="0.6"/>`).join('');
  // hollow needle: the specimen sits in the side window, inside the muscle
  const needle = `<g transform="translate(118 176) rotate(28)"><path d="M-8 -128H8V-4L-8 8Z" fill="${round(s, STEEL)}" stroke="#65717c" stroke-width="1.2"/><rect x="-5" y="-36" width="10" height="26" rx="3" fill="#59323a"/><rect x="-4" y="-33" width="8" height="20" rx="3" fill="${s.dome('#d9645a')}" stroke="#7f2c2c" stroke-width="0.8"/>${box(s, -17, -144, 34, 17, 5, '#5f86b3')}${box(s, -6, -168, 12, 25, 3, STEEL, { across: true })}${box(s, -15, -177, 30, 11, 5, '#5f86b3')}</g>`;
  return art(240, 234, s, `${layer(150, 72, [[0, '#d7675f'], [1, '#a53d3c']])}${fibres}${layer(116, 36, [[0, '#fae9b9'], [1, '#eacb7f']])}${fat}${layer(146, 5, [[0, '#f6efe6'], [1, '#d9c9bb']])}${layer(100, 17, [[0, '#f0c8ad'], [1, '#d99f80']])}${needle}`);
}

const stir = (s, x, y, w = 34) => box(s, x - w / 2, y - 5, w, 10, 5, '#f1f4f6', { shade: 0.22 });
export function respirometryChamber() {
  const s = studio('rc'); const beads = [[78, 118, 30, 14, 20], [124, 106, 28, 13, -24], [150, 136, 28, 13, 40], [96, 150, 30, 14, -10], [132, 172, 28, 13, 12], [80, 182, 26, 12, 50]].map((m) => mito(s, ...m)).join('');
  return art(236, 240, s, `${can(s, 56, 92, 116, 124, WATER, { e: 11, a: 0.75 })}${lid(56, 92, 116, '#d3e8f5', 11)}${beads}${stir(s, 114, 211, 40)}<path d="M50 26V214A64 14 0 0 0 178 214V26" fill="none" stroke="#8ca3b5" stroke-width="3"/><path d="M58 60V206" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.75"/>${can(s, 56, 36, 116, 48, DARK, { e: 10 })}${lid(56, 36, 116, '#75828f', 10)}${tube([[114, 4], [114, 50], [114, 94]], 8, '#dfe8ee', { shade: 0.22 })}<g>${box(s, 176, 128, 18, 30, 3, '#d9b45c')}${box(s, 192, 122, 36, 42, 7, '#8d99a5')}<ellipse cx="172" cy="143" rx="5" ry="11" fill="#f2cf74" stroke="#8a6a22" stroke-width="1"/></g>`);
}
export function respirometer() {
  const s = studio('rs');
  const well = (x) => `${box(s, x - 27, 72, 54, 78, 8, '#2f3b46', { shine: 0.12 })}${can(s, x - 19, 92, 38, 46, WATER, { e: 5, a: 0.92 })}${lid(x - 19, 92, 38, '#d3e8f5', 5)}${stir(s, x, 136, 18)}${[[-9, 108], [6, 116], [-3, 124]].map(([a, y]) => mito(s, x + a, y, 13, 6.5, a * 5)).join('')}${can(s, x - 20, 46, 40, 36, DARK, { e: 5 })}${lid(x - 20, 46, 40, '#7d8a96', 5)}${tube([[x, 16], [x, 34], [x, 47]], 5, STEEL)}`;
  return art(240, 214, s, `${box(s, 8, 62, 224, 130, 16, '#c9d2da', { shade: 0.28 })}${box(s, 22, 190, 30, 10, 4, DARK)}${box(s, 188, 190, 30, 10, 4, DARK)}${well(62)}${well(178)}${box(s, 97, 84, 46, 36, 5, '#27323c', { shine: 0.1 })}<path d="M102 93C112 93 114 101 121 102S130 112 138 113" fill="none" stroke="#7fd0f0" stroke-width="2.2" stroke-linecap="round"/>${s.ball(108, 136, 5.5, 5.5, '#6cbb7a')}${s.ball(132, 136, 5.5, 5.5, '#e0a94e')}<rect x="20" y="162" width="200" height="16" rx="5" fill="#8e9ba7" opacity="0.5"/>`);
}
export function metabolicCage(t) {
  const s = studio('mc');
  const wires = Array.from({ length: 13 }, (_, i) => `M${43 + i * 12} 128v7`).join('');
  return art(240, 250, s, `<rect x="34" y="24" width="158" height="106" rx="5" fill="${s.linear([[0, '#e7f2f8', 0.55], [0.5, '#bdd9e8', 0.22], [1, '#a9cadb', 0.42]], [0, 0, 1, 1])}" stroke="#87a2b3" stroke-width="2.2"/>${mouse(s, 52, 66, 0.4, t)}<path d="M44 34V116" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>${box(s, 26, 12, 174, 14, 5, '#8593a0')}<path d="M34 131H192" stroke="#7c8995" stroke-width="3.4"/><path d="${wires}" stroke="#7c8995" stroke-width="2"/>${`<g transform="rotate(24 196 72)">${can(s, 186, 34, 24, 58, WATER, { e: 4, a: 0.9 })}${box(s, 184, 24, 28, 11, 3, DARK)}${tube([[198, 94], [198, 106], [197, 118]], 5, STEEL)}</g>`}<path d="M34 138H192L128 186V200H98V186Z" fill="${round(s, '#cfe0ea')}" stroke="#7c93a2" stroke-width="1.4" stroke-linejoin="round"/>${can(s, 97, 206, 32, 32, '#eacb5c', { e: 5, a: 0.95 })}${lid(97, 214, 32, '#f5e08d', 5)}<path d="M96 197V238A17 6 0 0 0 130 238V197" fill="none" stroke="#8ca3b5" stroke-width="2.2"/>`);
}
export function transcutaneousGFR(t) {
  const s = studio('tg');
  const waves = [14, 24, 34].map((r, i) => `<path d="M${104 - r} ${72 - r * 0.5}A${r} ${r} 0 0 1 ${104 + r} ${72 - r * 0.5}" fill="none" stroke="#69ad74" stroke-width="3.4" stroke-linecap="round" opacity="${1 - i * 0.2}"/>`).join('');
  return art(240, 214, s, `${mouse(s, -6, 62, 0.82, t)}<g transform="translate(106 96) rotate(3) scale(0.86)"><path d="M-40 10C-30 1 30 1 40 10L36 18C22 10 -22 10 -36 18Z" fill="#f4efe4" stroke="#b5a98d" stroke-width="1"/>${box(s, -25, -10, 50, 18, 6, DARK)}${s.ball(-11, -1, 4.6, 4.6, '#6fc1ee')}${s.ball(4, -1, 4.6, 4.6, '#79cf86')}${s.ball(16, -1, 2.6, 2.6, '#d9dfe4', { sw: 0.6 })}</g>${waves}`);
}
export function sieveStack() {
  const s = studio('ss'); let out = '';
  [[164, 6, '#8fb8dd'], [114, 9, '#e2bd62'], [64, 13, '#d98078']].forEach(([y, step, c], i) => {
    const id = `soft-ss-c${i}`; let mesh = ''; for (let v = 36; v < 210; v += step) mesh += `M${v} ${y - 22}V${y + 22}`; for (let v = y - 22; v < y + 22; v += step * 0.42) mesh += `M34 ${v.toFixed(1)}H206`;
    out += `${can(s, 30, y, 180, 36, STEEL, { e: 23 })}${lid(30, y, 180, '#dfe5ea', 23)}<clipPath id="${id}"><ellipse cx="120" cy="${y + 1}" rx="81" ry="18"/></clipPath><ellipse cx="120" cy="${y + 1}" rx="81" ry="18" fill="${lighter(c, 0.5)}"/><path clip-path="url(#${id})" d="${mesh}" stroke="${darker(c, 0.28)}" stroke-width="${i === 2 ? 1.3 : 0.8}"/><ellipse cx="120" cy="${y + 1}" rx="81" ry="18" fill="none" stroke="#76838f" stroke-width="1.4"/>`;
  });
  const bits = [[88, 60, 18, 20], [132, 70, -24, 18], [158, 58, 40, 18], [108, 30, -12, 20], [142, 24, 30, 18], [76, 26, 50, 17]].map(([x, y, r, l]) => `<g transform="rotate(${r} ${x} ${y})">${tube([[x - l / 2, y], [x, y - 3], [x + l / 2, y]], 8, '#d99a6c')}</g>`).join('');
  return art(240, 228, s, out + bits);
}

/** Seated side-view person in a towel. between and over add things on the body, such as a sensor. */
export function sauna(id = 'sa', over = '') {
  const s = studio(id); s.name = id;
  const planks = Array.from({ length: 8 }, (_, i) => box(s, 10, 10 + i * 24, 220, 24, 0, i % 2 ? '#c08a5c' : '#c99566', { shine: 0.18, shade: 0.12, sw: 0.8 })).join('');
  const seat = `${box(s, 10, 148, 96, 13, 3, '#dcb180', { sw: 1.1 })}${box(s, 16, 161, 12, 44, 2, '#b88558')}${box(s, 84, 161, 12, 44, 2, '#b88558')}`;
  const sit = `<g transform="translate(46 20) scale(0.56)">${profile(s, 'p', { wear: 'towel', arm: { elbow: [33, 165], wrist: [84, 190] }, leg: { knee: [114, 210], ankle: [116, 307], foot: 0 }, over: typeof over === 'function' ? over(s) : over })}</g>`;
  const stones = [[166, 150, 11], [184, 146, 12], [203, 150, 11], [175, 138, 10], [194, 137, 10]].map(([x, y, r]) => s.ball(x, y, r, r * 0.82, '#8b9299')).join('');
  const stove = `${box(s, 156, 154, 58, 50, 5, '#56626e')}<path d="M166 170H204M166 180H204M166 190H204" stroke="#e58b4e" stroke-width="3.4" stroke-linecap="round"/>`;
  const steam = [168, 186, 204].map((x, i) => `<path d="M${x} ${122 - i % 2 * 6}C${x - 12} 106 ${x + 12} 94 ${x} 78S${x + 8} 56 ${x} ${44 + i * 5}" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`).join('');
  const sweat = [[84, 40], [82, 84], [37, 66]].map(([x, y]) => s.shape(`M${x} ${y - 6}C${x + 5} ${y + 1} ${x + 5} ${y + 6} ${x} ${y + 6}S${x - 5} ${y + 1} ${x} ${y - 6}Z`, '#8cc6ee', { sw: 0.8 })).join('');
  return art(240, 214, s, `${planks}${seat}${sit}${sweat}${stones}${stove}${steam}<rect x="10" y="10" width="220" height="194" rx="4" fill="none" stroke="#7d5535" stroke-width="3"/>`);
}

/**
 * Faceless sensor: a plain, smooth pod on a woven strap, with no screen. The strap spans the limb, w across, and curves to follow it.
 */
export const strapPaint = (s) => s.linear([[0, '#26303a'], [0.25, '#62717f'], [0.6, '#435059'], [1, '#222b34']], [0, 0, 1, 0]);
export const podPaint = (s) => s.linear([[0, '#9aa6b1'], [0.35, '#71808d'], [1, '#46525d']], [0, 0, 0.7, 1]);
export function wearable(s, x, y, w, rot = 0, k = 1) {
  const weave = [-6, 1, 8].map((v) => `M${-w / 2} ${v - 3}Q0 ${v + 7} ${w / 2} ${v - 3}`).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="M${-w / 2} -13Q0 -3 ${w / 2} -13V15Q0 25 ${-w / 2} 15Z" fill="${strapPaint(s)}" stroke="#1d252d" stroke-width="1.2"/><path d="${weave}" fill="none" stroke="#8d9aa6" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.55"/><path d="M-18 -13Q0 -6 18 -13Q24 -14 24 -7V11Q24 17 18 18Q0 24 -18 18Q-24 17 -24 11V-7Q-24 -14 -18 -13Z" fill="${podPaint(s)}" stroke="#262f37" stroke-width="1.3"/><path d="M-17 -8Q0 -2 17 -8" fill="none" stroke="#dfe6eb" stroke-width="1.6" stroke-linecap="round" opacity="0.4"/></g>`;
}
export function wearableOnThigh() {
  const s = studio('wt');
  return art(240, 240, s, `${limb([[120, 2, 100], [120, 50, 93], [120, 104, 78], [119, 146, 65], [119, 170, 63], [119, 200, 62], [120, 238, 58]], 72, SKIN, { cap: false })}<path d="M98 168C100 152 138 152 140 168C142 186 130 192 119 192S96 186 98 168Z" fill="${s.dome('#e4b799', { shade: 0.16 })}" stroke="${darker(SKIN, 0.3)}" stroke-width="1"/><path d="M96 198C104 206 134 206 142 198" fill="none" stroke="${darker(SKIN, 0.35)}" stroke-width="1.4"/>${wearable(s, 120, 76, 88, 0, 1)}`);
}
export function wearableOnWrist() { const s = studio('ww'); return art(246, 150, s, forearm(s, -46) + wearable(s, 125, 74, 48, 90, 0.74)); }
export function bioimpedance() {
  const s = studio('bi'); const wire = (d) => `<path d="${d}" fill="none" stroke="#5a6773" stroke-width="3" stroke-linejoin="round"/>`;
  const band = (x, c) => { const h = forearmHalf(x) + 2.5; const top = 130 - h; const bot = 130 + h; return `<path d="M${x - 6} ${top}Q${x - 1} 130 ${x - 6} ${bot}H${x + 6}Q${x + 11} 130 ${x + 6} ${top}Z" fill="${s.linear([[0, lighter(c, 0.6)], [0.45, c], [1, darker(c, 0.35)]])}" stroke="${darker(c, 0.5)}" stroke-width="1.1"/>`; };
  const meter = (y, inner, c) => s.ball(76, y, 19, 19, c, { shine: 0.75, shade: 0.14 }) + inner;
  return art(246, 250, s, `${wire('M22 106V24H128V116')}${wire('M52 152V226H100V148')}${forearm(s, 10)}${band(22, '#e0b65c')}${band(128, '#e0b65c')}${band(52, '#aab6c1')}${band(100, '#aab6c1')}${meter(24, '<path d="M65 24q5.5 -12 11 0t11 0" fill="none" stroke="#39454f" stroke-width="3" stroke-linecap="round"/>', '#f3dda2')}${meter(226, '<text x="76" y="233" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#39454f">V</text>', '#dce4ea')}`);
}

export const SOFT_STUDIES = {
  'muscle-biopsy': muscleBiopsy, respirometer, 'respirometry-chamber': respirometryChamber, 'metabolic-cage': metabolicCage, 'transcutaneous-gfr': transcutaneousGFR, 'sieve-stack': sieveStack,
  sauna: () => sauna(), 'wearable-on-wrist': wearableOnWrist, 'wearable-on-thigh': wearableOnThigh, bioimpedance,
};
