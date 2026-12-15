/**
 * kit/icons/soft-human.mjs
 * One adjustable standing figure, seen from the front, for every person in the icon set. Sex, weight and age move the same
 * set of body landmarks, so the figures share proportions and style. Original drawing; generic people, not portraits.
 *   figure(s, { sex: 'm' | 'f' | 'n', weight: 0..2, age: 'child' | 'teen' | 'adult' | 'older', skin, hair, style, shirt, shorts })
 * The figure stands on y = 400 (an adult is about 396 tall) and is centred on x = 0.
 */
import { smooth, studio, form, tube, darker, lighter, mix, art } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
/** [x, y] for a man and for a woman, then how far x and y move per step of weight. Right half, neck to crotch. */
const BODY = [
  ['neck', [11.5, 44], [9, 44], 2.2, 0], ['neck2', [12, 66], [9.2, 67], 2.6, 0], ['trap', [22, 73], [18, 74], 4, -0.5], ['shoulder', [38, 78], [32, 79], 5, 0],
  ['deltoid', [48, 87], [41, 88], 7.5, 0], ['deltoid2', [53, 103], [45, 103], 9.5, 0], ['arm1', [54, 124], [46, 124], 12, 0], ['arm2', [55, 146], [48, 146], 13, 0],
  ['elbow', [58, 168], [51, 166], 13, 0], ['fore1', [61.5, 186], [54, 184], 13.5, 0], ['fore2', [62.5, 204], [55.5, 202], 12.5, 0], ['wrist', [61.5, 222], [55.5, 219], 11.5, 0],
  ['hand1', [65, 235], [58.5, 231], 11.5, 0], ['hand2', [65.5, 247], [59, 242], 11.5, 0], ['finger', [62.5, 261], [56.8, 255], 11.5, 0], ['finger2', [59, 264], [53.8, 258], 11.5, 0], ['finger3', [57, 258], [52, 252], 11.3, 0],
  ['palm', [56.5, 248], [51.5, 243], 11, 0], ['thumb', [53.5, 251], [48.8, 246], 11, 0], ['thumb2', [51.2, 247], [46.8, 242], 11, 0], ['thumb3', [52, 236], [47.5, 232], 11, 0],
  ['wrist2', [53, 222], [48.6, 219], 10, 0], ['fore3', [49.5, 204], [45.6, 202], 9.5, 0], ['fore4', [46.5, 186], [42.6, 184], 9.5, 0], ['elbow2', [44.5, 168], [40.6, 166], 9.5, 0],
  ['arm3', [41.5, 146], [37, 146], 8.5, 0], ['armpit', [37, 121], [31.5, 121], 7, 2],
  ['chest', [35.5, 134], [28.8, 133], 9, 0], ['rib', [32.5, 150], [25.5, 149], 13, 0], ['waist', [30.5, 170], [23.8, 165], 16, 2], ['belly', [31.5, 188], [28.5, 184], 15.5, 2], ['hip', [34, 205], [35, 206], 11, 2],
  ['thigh1', [35.5, 224], [36.5, 226], 9, 0], ['thigh2', [33.5, 252], [33, 254], 8, 0], ['thigh3', [29, 278], [27, 280], 6.5, 0], ['knee', [25.5, 300], [22.8, 302], 5, 0], ['calf1', [26.5, 318], [23.4, 320], 5, 0],
  ['calf2', [25.5, 338], [21.8, 340], 4.5, 0], ['shin', [20, 362], [17.2, 364], 3, 0], ['ankle', [17.5, 378], [15, 379], 2.4, 0], ['foot1', [21, 388], [18, 389], 2.4, 0], ['foot2', [22, 396], [19, 396.5], 2.4, 0], ['toe', [15, 399.5], [12.8, 399.5], 1.6, 0], ['toe2', [8, 397], [7, 397.5], 0.8, 0],
  ['foot3', [7.5, 387], [6.6, 388], 0.4, 0], ['ankle2', [8, 376], [6.8, 377], -0.2, 0], ['shin2', [6.5, 358], [5.8, 360], -0.6, 0], ['calf3', [4.8, 334], [4.2, 336], -1.2, 0], ['knee2', [6.8, 302], [5.2, 304], -2, 0], ['thigh4', [4.2, 270], [2.8, 270], -1.4, 0], ['thigh5', [2.2, 240], [1.4, 240], -0.5, 0], ['crotch', [0, 219], [0, 219], 0, 2],
];
const AGES = { adult: [1, 1, 1], teen: [0.93, 0.87, 0.97], child: [0.66, 0.71, 0.93], older: [0.965, 0.97, 1] };

function landmarks({ sex = 'n', weight = 0, age = 'adult' }) {
  const mixSex = age === 'child' ? 0.45 + (sex === 'f' ? 0.1 : 0) : age === 'teen' ? { m: 0.22, f: 0.85, n: 0.55 }[sex] : { m: 0, f: 1, n: 0.48 }[sex];
  const [ky, kx] = AGES[age]; const P = {};
  for (const [name, m, f, dw, dy] of BODY) {
    let x = m[0] + (f[0] - m[0]) * mixSex + dw * weight * (name === 'waist' || name === 'belly' ? 1 - 0.12 * mixSex : name === 'hip' || name.startsWith('thigh') ? 1 + 0.14 * mixSex : 1); let y = m[1] + (f[1] - m[1]) * mixSex + dy * weight;
    if (age === 'older') { if (['waist', 'belly', 'rib'].includes(name)) x += 4; if (/deltoid|shoulder/.test(name)) { x -= 2.4; y += 2.5; } if (/calf|thigh[123]/.test(name)) x -= 1.4; }
    P[name] = [x * kx, 400 - (400 - y) * ky];
  }
  P.crotch[0] = 0;
  return P;
}
const halfLine = (P) => Object.values(P);
const mirror = (half) => smooth([...half, ...half.slice().reverse().map(([x, y]) => [-x, y])]);
/** Whole body below the head as one closed outline. */
export function bodyPath(o) {
  const half = halfLine(landmarks(o)); const pts = [...half.slice(0, -1), half[half.length - 1], ...half.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
  return smooth(pts);
}

const HEAD = (sex, weight, age) => {
  const jaw = { m: 14.6, f: 12, n: 13.2 }[sex] + weight * 3.2 - (age === 'child' ? 0.6 : 0); const cheek = { m: 18.4, f: 17.4, n: 17.9 }[sex] + weight * 2.8 + (age === 'child' ? 1.2 : 0); const chin = { m: 7.2, f: 4.8, n: 6 }[sex] + weight * 2.6; const len = (age === 'child' ? 58 : 60.5) + weight * 0.6;
  const half = [[0, 6], [10, 8.2], [16.6, 16], [cheek, 29], [cheek - 0.6, 39], [jaw, 50], [chin, len - 2.6]];
  return { d: smooth([...half, [0, len], ...half.slice(1).reverse().map(([x, y]) => [-x, y])]), cheek, len, jaw };
};
/** Hair: back part goes behind the head, front part over it. */
const HAIR = {
  short: (k) => ['', `M${-k - 0.8} 31C${-k - 3.600} 14 -13 1 2 1C16 1 ${k + 3.400} 12 ${k + 0.8} 31C${k + 0.2} 27 ${k - 1.2} 23 ${k - 3} 20C8 21 -2 18 -8 14C-11 19 ${-k + 1} 22 ${-k - 0.8} 31Z`],
  crop: (k) => ['', `M${-k - 0.4} 28C${-k - 2.400} 13 -12 3.500 0 3.500S${k + 2.400} 13 ${k + 0.4} 28C${k - 1.4} 22 ${k - 4} 17.500 12 16C4 14 -4 14 -12 16C${-k + 4} 17.500 ${-k + 1.4} 22 ${-k - 0.4} 28Z`],
  bob: (k) => [`M0 1C-17 1 ${-k - 6} 14 ${-k - 6} 32C${-k - 6} 44 ${-k - 7.500} 52 ${-k - 5} 58C-16 63 -9 60 -6 56H6C9 60 16 63 ${k + 5} 58C${k + 7.500} 52 ${k + 6} 44 ${k + 6} 32C${k + 6} 14 17 1 0 1Z`, `M${-k - 1.600} 44C${-k - 4.500} 18 -12 2 1 2C14 2 ${k + 4.500} 18 ${k + 1.600} 44C${k + 0.4} 34 ${k - 2} 25 10 16C2 22 -10 24 ${-k + 2} 27C${-k} 32 ${-k - 0.6} 38 ${-k - 1.600} 44Z`],
  long: (k) => [`M0 0C-18 0 ${-k - 6} 14 ${-k - 6} 34C${-k - 7} 54 ${-k - 12} 74 ${-k - 6} 94C-18 100 -12 92 -10 80H10C12 92 18 100 ${k + 6} 94C${k + 12} 74 ${k + 7} 54 ${k + 6} 34C${k + 6} 14 18 0 0 0Z`, `M${-k - 1.500} 46C${-k - 4.500} 18 -12 1.500 0 1.500S${k + 4.500} 18 ${k + 1.500} 46C${k} 34 ${k - 4} 22 2 13C-6 24 ${-k} 32 ${-k - 1.500} 46Z`],
  ponytail: (k) => [`M8 4C26 6 34 24 30 44C28 56 32 66 24 74C20 60 22 46 16 30Z`, `M${-k - 0.8} 34C${-k - 3.200} 14 -12 2 0 2S${k + 3.200} 14 ${k + 0.8} 34C${k - 1} 24 ${k - 6} 17 4 13C-8 16 ${-k + 3} 22 ${-k - 0.8} 34Z`],
  bun: (k) => [`M0 -12C9 -12 12 -5 11 1C10 7 -10 7 -11 1C-12 -5 -9 -12 0 -12Z`, `M${-k - 0.8} 34C${-k - 3} 14 -12 2 0 2S${k + 3} 14 ${k + 0.8} 34C${k - 1} 24 ${k - 5} 17 0 13C${-k + 5} 17 ${-k + 1} 24 ${-k - 0.8} 34Z`],
  curls: (k) => [smooth([[0, -5], [15, -1], [25, 11], [28, 27], [25, 42], [k + 1, 46], [0, 40], [-k - 1, 46], [-25, 42], [-28, 27], [-25, 11], [-15, -1]]), `M${-k - 3} 34C${-k - 5} 12 -12 0 0 0S${k + 5} 12 ${k + 3} 34C${k - 1} 30 ${k} 24 ${k - 4} 21C11 22 10 16 5 18C0 14 -5 19 -9 17C-13 22 ${-k + 2} 22 ${-k + 1.500} 28Z`],
  thinning: (k) => [`M${-k - 1} 42C${-k - 4.500} 34 ${-k - 3} 22 ${-k + 1} 18H${k - 1}C${k + 3} 22 ${k + 4.500} 34 ${k + 1} 42Z`, ''],
  short2: (k) => ['', `M${-k - 1.200} 40C${-k - 4.600} 16 -14 0 0 0.500C15 0 ${k + 4.600} 16 ${k + 1.200} 40C${k} 33 ${k - 1.4} 27 ${k - 3} 22C9 15 2 14 -5 13C-9 20 ${-k + 2} 24 ${-k - 1.200} 40Z`],
};
export const SKINS = { light: '#e6b696', tan: '#cf9c78', brown: '#a8714f', deep: '#79503b' };

export function figure(s, o = {}) {
  const { sex = 'n', weight = 0, age = 'adult', skin = SKINS.light, hair = '#5a4031', style = { m: 'short', f: 'bob', n: 'short2' }[sex], shirt = '#6f94bf', shorts = '#4f6077', key = 'a', silhouette = null, cane = false, pants = age === 'older' } = o;
  const P = landmarks({ sex, weight, age }); const body = bodyPath({ sex, weight, age }); const [ky, kx, hk] = AGES[age]; const head = HEAD(sex, weight, age);
  const top = P.neck[1] - 44 * hk; const k = head.cheek; const [backHair, frontHair] = HAIR[style](k);
  const place = (b) => `<g transform="translate(0 ${f1(top)}) scale(${hk})">${b}</g>`; const id = `${s.name}-${key}`;
  const ears = [-1, 1].map((e) => [e * (k + 0.4), 33]);
  if (silhouette) return `<g fill="${silhouette}" stroke="${silhouette}" stroke-width="0.9" stroke-linejoin="round">${place(`<path d="${backHair}"/><path d="${head.d}"/><path d="${frontHair}"/>${ears.map(([x, y]) => `<ellipse cx="${f1(x)}" cy="${y}" rx="2.8" ry="5.4"/>`).join('')}`)}<path d="${body}"/></g>`;
  const y = (v) => 400 - (400 - v) * ky; const pit = P.armpit; const gap = (a, b) => [(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2];
  const gaps = [pit, gap('arm3', 'chest'), gap('elbow2', 'waist'), gap('fore3', 'hip')]; const hem = P.hip[1] + 5;
  const neckW = P.neck2[0] + (sex === 'f' ? 5.5 : 2.6) * kx; const neckY = P.trap[1] - 1; const scoop = P.trap[1] + (sex === 'f' ? 17 : 8) * ky;
  // shirt: the body outline cut at neckline, sleeve hems and lower hem
  const sleeve = P.arm1[1] + (age === 'child' ? 2 : 6); const R = [[neckW, neckY - 8], [P.deltoid[0] + 30, neckY - 8], [P.arm2[0] + 30, sleeve + 0.5], [pit[0] + 2.6, sleeve - 1.5], [pit[0] + 1.2, pit[1] + 1], ...gaps.slice(1), [gaps[3][0], hem]];
  const poly = `M${R.map((p) => p.map(f1).join(' ')).join('L')}L${[...R].reverse().map(([x, v]) => `${f1(-x)} ${f1(v)}`).join('L')}Q${f1(-neckW * 0.8)} ${f1(scoop)} 0 ${f1(scoop)}Q${f1(neckW * 0.8)} ${f1(scoop)} ${f1(neckW)} ${f1(neckY - 8)}Z`;
  const legEnd = pants ? P.ankle[1] - 1 : P.thigh2[1] + (sex === 'f' ? -4 : 8) * ky;
  const legs = `M${f1(-gaps[3][0])} ${f1(P.belly[1] + 6)}H${f1(gaps[3][0])}L${f1(gaps[3][0] - 1)} ${f1(P.hip[1] + 6)}L${f1(P.thigh1[0] + 2.4)} ${f1(P.thigh1[1])}V${f1(legEnd)}H0H${f1(-P.thigh1[0] - 2.4)}V${f1(P.thigh1[1])}L${f1(-gaps[3][0] + 1)} ${f1(P.hip[1] + 6)}Z`;
  const trunkEnd = Object.keys(P).indexOf('hip') + 1; const trunk = mirror([...halfLine(P).slice(0, trunkEnd), [P.hip[0] + 1, P.hip[1] + 24], [P.hip[0], P.hip[1] + 60]]);
  const cloth = (nm, shape, c, extra = '', body = trunk) => `<clipPath id="soft-form-${id}-${nm}c"><path d="${shape}"/></clipPath><g clip-path="url(#soft-form-${id}-${nm}c)"><path d="${body}" fill="${darker(c, 0.5)}" stroke="${darker(c, 0.5)}" stroke-width="3"/>${form(`${id}-${nm}`, body, c, { depth: 10, light: 0.8, sw: 0, extra })}</g>`;
  const fold = (d, c, w = 1.1, op = 0.5) => `<path d="${d}" fill="none" stroke="${darker(c, 0.45)}" stroke-width="${w}" stroke-linecap="round" stroke-opacity="${op}"/>`;
  const bustY = y(124) + weight * 3; const bust = sex === 'f' && age !== 'child' ? [-1, 1].map((e) => { const r = (11.5 + weight * 4.5) * kx; const cx = e * (12.5 + weight * 4.5) * kx; return `<path d="M${f1(cx - r)} ${f1(bustY)}C${f1(cx - r * 0.8)} ${f1(bustY + r)} ${f1(cx + r * 0.8)} ${f1(bustY + r)} ${f1(cx + r)} ${f1(bustY)}C${f1(cx + r * 0.6)} ${f1(bustY + r * 0.55)} ${f1(cx - r * 0.6)} ${f1(bustY + r * 0.55)} ${f1(cx - r)} ${f1(bustY)}Z" fill="${darker(shirt, 0.4)}" fill-opacity="0.3"/>`; }).join('') : '';
  const belly = weight > 0.6 || age === 'older' ? `<path d="M${f1(-P.belly[0] * 0.8)} ${f1(P.belly[1] - 2)}C${f1(-P.belly[0] * 0.5)} ${f1(P.belly[1] + 13)} ${f1(P.belly[0] * 0.5)} ${f1(P.belly[1] + 13)} ${f1(P.belly[0] * 0.8)} ${f1(P.belly[1] - 2)}C${f1(P.belly[0] * 0.45)} ${f1(P.belly[1] + 6)} ${f1(-P.belly[0] * 0.45)} ${f1(P.belly[1] + 6)} ${f1(-P.belly[0] * 0.8)} ${f1(P.belly[1] - 2)}Z" fill="${darker(shirt, 0.4)}" fill-opacity="0.26"/>` : '';
  const hems = `<g clip-path="url(#soft-form-${id}-b)">${[-1, 1].map((e) => `<path d="M${f1(e * (pit[0] + 1))} ${f1(sleeve - 1.5)}L${f1(e * (P.arm1[0] + 4))} ${f1(sleeve)}" stroke="${darker(shirt, 0.42)}" stroke-width="1.3"/>`).join('')}<path d="M${f1(-gaps[3][0])} ${f1(hem)}Q0 ${f1(hem + 1.5)} ${f1(gaps[3][0])} ${f1(hem)}" fill="none" stroke="${darker(shirt, 0.5)}" stroke-width="1.4"/><path d="M${f1(-P.thigh1[0] - 3)} ${f1(legEnd - 0.6)}H${f1(P.thigh1[0] + 3)}" stroke="${darker(shorts, 0.45)}" stroke-width="1.3"/></g>`;
  const shirtFolds = fold(`M${f1(pit[0] - 2)} ${f1(pit[1] + 3)}Q${f1(pit[0] - 7)} ${f1(pit[1] - 8)} ${f1(pit[0] - 5)} ${f1(pit[1] - 19)}M${f1(-pit[0] + 2)} ${f1(pit[1] + 3)}Q${f1(-pit[0] + 7)} ${f1(pit[1] - 8)} ${f1(-pit[0] + 5)} ${f1(pit[1] - 19)}`, shirt, 1, 0.4) + `<g clip-path="url(#soft-form-${id}-b)"><path d="M${f1(-neckW)} ${f1(neckY - 8)}Q${f1(-neckW * 0.8)} ${f1(scoop)} 0 ${f1(scoop)}Q${f1(neckW * 0.8)} ${f1(scoop)} ${f1(neckW)} ${f1(neckY - 8)}" fill="none" stroke="${darker(shirt, 0.3)}" stroke-width="3.8"/></g>`;
  const knees = pants ? '' : [-1, 1].map((e) => fold(`M${f1(e * (P.knee[0] + P.knee2[0]) / 2 - 5)} ${f1(P.knee[1] + 3)}q5 3.500 10 0`, skin, 1.1, 0.5)).join('');
  const toes = [-1, 1].map((e) => fold([0.62, 0.95, 1.22].map((q) => `M${f1(e * P.toe[0] * q)} ${f1(P.toe[1] - 2.8)}v1.900`).join(''), skin, 0.7, 0.6)).join('');
  const hands = [-1, 1].map((e) => { const a = P.finger; const b = P.palm; const t = [(a[0] + b[0]) / 2, b[1] - 1]; return fold([0.1, 0.42, 0.74].map((q) => `M${f1(e * (b[0] + (P.hand2[0] - b[0]) * (q + 0.1)))} ${f1(t[1] + 1)}L${f1(e * (P.finger3[0] + (P.finger[0] - P.finger3[0]) * (q + 0.1)))} ${f1(a[1] - 1.500)}`).join(''), skin, 0.7, 0.6); }).join('');
  const shoes = [-1, 1].map((e) => { const a = P.ankle; const b = P.ankle2; const base = P.toe[1]; return `<path d="M${f1(e * (b[0] - 1))} ${f1(a[1] + 4)}C${f1(e * (b[0] - 2.5))} ${f1(base - 4)} ${f1(e * (b[0] - 3))} ${f1(base + 0.4)} ${f1(e * b[0])} ${f1(base + 0.8)}H${f1(e * (P.foot2[0] + 1))}C${f1(e * (P.foot2[0] + 4))} ${f1(base)} ${f1(e * (P.foot2[0] + 1))} ${f1(base - 9)} ${f1(e * (a[0] + 1.4))} ${f1(a[1] + 4)}Z" fill="${s.linear([[0, '#7d8894'], [1, '#48535e']])}" stroke="#333c45" stroke-width="1.1"/><path d="M${f1(e * (b[0] - 1.5))} ${f1(base - 1.800)}H${f1(e * (P.foot2[0] + 2))}" stroke="#e8ecef" stroke-width="2"/>`; }).join('');
  // face: light features only
  const ink = mix(darker(skin, 0.62), '#2a1c18', 0.35); const brow = age === 'older' ? darker(hair, 0.25) : darker(hair, 0.2); const ey = age === 'child' ? 35 : 32.5; const ex = k * 0.43;
  const face = `${[-1, 1].map((e) => `<ellipse cx="${f1(e * ex)}" cy="${ey}" rx="1.7" ry="2.1" fill="${ink}"/><path d="M${f1(e * ex - 3.6)} ${ey - 5.4}Q${f1(e * ex)} ${ey - (sex === 'f' ? 8 : 7.2)} ${f1(e * ex + 3.6)} ${ey - 5.4}" fill="none" stroke="${brow}" stroke-width="${sex === 'f' ? 1.2 : 1.7}" stroke-linecap="round"/>`).join('')}<path d="M0.600 ${ey + 3}Q2.800 ${ey + 8} -0.800 ${ey + 8.600}" fill="none" stroke="${darker(skin, 0.36)}" stroke-width="1.1" stroke-linecap="round"/><path d="M-4.400 ${ey + 14}Q0 ${ey + 16.800} 4.400 ${ey + 14}" fill="none" stroke="${mix(darker(skin, 0.4), '#a8433f', 0.35)}" stroke-width="1.5" stroke-linecap="round"/>${age === 'older' ? `<path d="M${f1(-ex - 4)} ${ey + 4.500}q3.500 2 7 0M${f1(ex - 3)} ${ey + 4.500}q3.500 2 7 0M-7.500 ${ey + 9}q-2 3 -1.500 5M7.500 ${ey + 9}q2 3 1.500 5M-7 ${ey - 12}q7 -1.500 14 0" fill="none" stroke="${darker(skin, 0.34)}" stroke-width="0.8" stroke-linecap="round"/>` : ''}${weight > 1.2 ? `<path d="M${f1(-head.jaw * 0.62)} ${f1(head.len - 4.500)}Q0 ${f1(head.len + 0.5)} ${f1(head.jaw * 0.62)} ${f1(head.len - 4.500)}" fill="none" stroke="${darker(skin, 0.3)}" stroke-width="0.9" stroke-linecap="round"/>` : ''}`;
  const hairPath = (d) => (d ? `<path d="${d}" fill="${s.radial([[0, lighter(hair, 0.28)], [0.55, hair], [1, darker(hair, 0.3)]], { cx: 0.36, cy: 0.2, r: 0.85 })}" stroke="${darker(hair, 0.45)}" stroke-width="1"/>` : '');
  const headArt = place(`${ears.map(([x, yy]) => `<ellipse cx="${f1(x)}" cy="${yy}" rx="2.8" ry="5.4" fill="${darker(skin, 0.06)}" stroke="${darker(skin, 0.5)}" stroke-width="1"/>`).join('')}${form(`${id}-h`, head.d, skin, { depth: 6, sw: 1.1 })}${face}${hairPath(frontHair)}`);
  const ny = top + head.len * hk; const neckShade = `<path d="M${f1(-P.neck2[0] - 4)} ${f1(ny - 14)}H${f1(P.neck2[0] + 4)}V${f1(ny - 1)}Q0 ${f1(ny + 9)} ${f1(-P.neck2[0] - 4)} ${f1(ny - 1)}Z" fill="${darker(skin, 0.4)}" fill-opacity="0.35"/>`;
  const stick = cane ? tube([[P.palm[0] + 4, P.hand2[1] - 1], [P.palm[0] + 8, 320], [P.palm[0] + 11, 397]], 5, '#8a5f3e', { edge: 0.9 }) + tube([[P.palm[0] - 9, P.hand2[1] + 1], [P.palm[0] - 3, P.hand2[1] - 5], [P.palm[0] + 5, P.hand2[1] - 2]], 5.5, '#8a5f3e', { edge: 0.9 }) : '';
  return `${place(hairPath(backHair))}${stick}${form(`${id}-b`, body, skin, { depth: 9, sw: 1.3, extra: neckShade + hands })}${knees}${pants ? '' : toes}${cloth('p', legs, shorts, fold(`M0 ${f1(P.crotch[1] - 12)}V${f1(P.crotch[1] + 2)}M0 ${f1(P.crotch[1])}L${f1(8 * kx)} ${f1(P.crotch[1] - 5)}M0 ${f1(P.crotch[1])}L${f1(-8 * kx)} ${f1(P.crotch[1] - 5)}`, shorts, 1.1, 0.7), bodyPath({ sex, weight, age }))}${cloth('t', poly, shirt, bust + belly)}${hems}${shirtFolds}${pants || o.shoes ? shoes : ''}${headArt}`;
}

const one = (id, o) => () => { const s = studio(id); s.name = id; const tall = { child: 284, teen: 378 }[o.age] ?? 412; const w = 160 + (o.weight ?? 0) * 34; const g = { child: 136, teen: 12 }[o.age] ?? 0; return art(Math.max(w, 120), tall, s, `<g transform="translate(${Math.max(w, 120) / 2} ${(o.style === 'bun' ? 12 : 6) - g})">${figure(s, o)}</g>`); };
const P = {
  man: ['Man', { sex: 'm' }], woman: ['Woman', { sex: 'f', shirt: '#b5788c' }], person: ['Adult, gender-neutral', { sex: 'n', shirt: '#7aa58a' }],
  'man-overweight': ['Man, overweight', { sex: 'm', weight: 1, skin: SKINS.tan, hair: '#3a2a22', style: 'crop', shirt: '#c08a5a' }], 'woman-overweight': ['Woman, overweight', { sex: 'f', weight: 1, style: 'ponytail', hair: '#7a4a2c', shirt: '#6f94bf' }],
  'man-obese': ['Man with obesity', { sex: 'm', weight: 2, shirt: '#6f94bf' }], 'woman-obese': ['Woman with obesity', { sex: 'f', weight: 2, skin: SKINS.brown, hair: '#2b201c', style: 'curls', shirt: '#8f7fb8' }], 'person-obese': ['Adult with obesity, gender-neutral', { sex: 'n', weight: 2, shirt: '#7aa58a' }],
  'man-older': ['Older man', { sex: 'm', age: 'older', hair: '#c9cdd1', style: 'thinning', shirt: '#8a9a6f', shorts: '#5d6470', cane: true }], 'woman-older': ['Older woman', { sex: 'f', age: 'older', hair: '#d3d6d9', style: 'bun', shirt: '#a77fa0', shorts: '#59626f' }],
  'person-overweight': ['Adult, overweight, gender-neutral', { sex: 'n', weight: 1, skin: SKINS.deep, hair: '#201815', style: 'curls', shirt: '#c08a5a' }], 'person-older': ['Older adult, gender-neutral', { sex: 'n', age: 'older', hair: '#bfc4c9', skin: SKINS.tan, shirt: '#6f94bf', shorts: '#5d6470' }], teen: ['Teenager, gender-neutral', { sex: 'n', age: 'teen', hair: '#33251f', skin: SKINS.tan, shirt: '#8f7fb8' }],
  'teen-boy': ['Teenage boy', { sex: 'm', age: 'teen', skin: SKINS.brown, hair: '#241a17', style: 'crop', shirt: '#d0a24e' }], 'teen-girl': ['Teenage girl', { sex: 'f', age: 'teen', hair: '#8a5a34', style: 'long', shirt: '#5f9e98' }],
  boy: ['Boy', { sex: 'm', age: 'child', shirt: '#cf7a5c' }], girl: ['Girl', { sex: 'f', age: 'child', skin: SKINS.tan, hair: '#33251f', style: 'ponytail', shirt: '#e0b04e' }], child: ['Child, gender-neutral', { sex: 'n', age: 'child', skin: SKINS.deep, hair: '#201815', style: 'curls', shirt: '#6f94bf' }],
};
const SHADE = P;
export const HUMANS = { ...Object.fromEntries(Object.entries(P).map(([id, [, o]]) => [id, one(id, o)])), ...Object.fromEntries(Object.keys(SHADE).map((id) => [`${id}-silhouette`, (t = {}) => one(`${id}-silhouette`, { ...P[id][1], cane: false, silhouette: t.line ?? '#3d4852' })()])) };
export const HUMAN_TITLES = { ...Object.fromEntries(Object.entries(P).map(([id, [t]]) => [id, t])), ...Object.fromEntries(Object.keys(SHADE).map((id) => [`${id}-silhouette`, `${P[id][0]}, silhouette`])) };
