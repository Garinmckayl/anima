/**
 * kit/icons/soft-profile.mjs
 * The same person as figure() in soft-human.mjs, seen from the side and facing right. Both views share one scale (about 400 tall,
 * head about 60), so side-view scenes match the standing participants. Limbs follow joint positions, so one body can stand, sit,
 * run, drink or lie down.
 */
import { spline, smooth, studio, form, darker, lighter, mix } from './soft.mjs';

const f1 = (v) => Number(v.toFixed(1));
const poly = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`).join('');
export const SKIN = '#e6b696'; const HAIR = '#5a4031';

/** Closed outline of a tapering limb through points [x, y, width], with rounded ends. */
export function limbPath(pts, { start = true } = {}) {
  const c = spline(pts, 3); const L = []; const R = []; const N = c.length;
  const dir = (i) => { const a = c[Math.max(0, i - 2)]; const b = c[Math.min(N - 1, i + 2)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  c.forEach(([x, y, w], i) => { const [u, v] = dir(i); L.push([x - (v * w) / 2, y + (u * w) / 2]); R.push([x + (v * w) / 2, y - (u * w) / 2]); });
  const cap = (i, s) => { const [x, y, w] = c[i]; const [u, v] = dir(i); const a0 = Math.atan2(u * s, -v * s); return Array.from({ length: 7 }, (_, k) => { const a = a0 - ((k + 1) / 8) * Math.PI; return [x + (w / 2) * Math.cos(a), y + (w / 2) * Math.sin(a)]; }); };
  return `${poly([...L, ...cap(N - 1, 1), ...R.reverse(), ...(start ? cap(0, -1) : [])])}Z`;
}
export const limbForm = (id, pts, color = SKIN, o = {}) => form(id, limbPath(pts), color, { depth: Math.max(3, Math.max(...pts.map((p) => p[2])) * 0.24), sw: 1.2, ...o });

/** Head and neck from the side. About 57 wide and 62 tall, with the neck running down to y = 78. */
export function headSide(s, key, { skin = SKIN, hair = HAIR, style = 'short', age = 'adult' } = {}) {
  const d = smooth([[27, 1], [38, 3], [46, 10], [49.6, 19], [50, 26], [49.4, 30.5], [51.8, 35.5], [54.8, 40.5], [53.8, 43.2], [50.8, 44.4], [51.8, 47.6], [50.6, 49.8], [51.2, 52.2], [49.4, 54.6], [49.6, 58], [46, 61.4], [39, 61], [33, 60.5], [31.5, 66], [32.5, 78], [13, 78], [13, 64], [8.5, 52], [5, 38], [6, 20], [14, 6.5]]);
  const ink = mix(darker(skin, 0.62), '#2a1c18', 0.35); const paint = s.radial([[0, lighter(hair, 0.28)], [0.55, hair], [1, darker(hair, 0.3)]], { cx: 0.42, cy: 0.16, r: 0.85 });
  const cut = { short: 'M47.5 13C46 4 37 -1.5 26 -1.5C11 -1.5 2.5 9 2.5 24C2.5 34 4 41 7 47.5C10 49 13.5 48 15 45.5C17 43 18.80 40.50 20 38C20.5 34 24 31 27.5 32L31 37C32.5 33 32.5 28 34 24C37 19 43 17 47.5 13Z', thinning: 'M8.5 54C4 44 2.5 33 4 22C12 22 20 24 27 25C30 27 31 32 30.5 37L27.5 32C24 31 20.5 34 20 38C18.5 43 16 50 15 53Z' };
  const long = { ponytail: 'M6 14C-6 14 -14 26 -12 44C-11 56 -8 66 -3 72C1 64 -1 52 2 42C4 34 8 26 10 20Z', bun: 'M8 2C2 -8 -10 -6 -11 4C-12 14 -2 19 5 14Z' }[style];
  const hairShape = (q) => `<path d="${q}" fill="${paint}" stroke="${darker(hair, 0.45)}" stroke-width="1" stroke-linejoin="round"/>`;
  return `${long ? hairShape(long) : ''}${form(key, d, skin, { depth: 6, sw: 1.1 })}${hairShape(cut[style] ?? cut.short)}${style === 'thinning' ? '' : `<path d="M8 30C9 16 17 6 30 4M12.5 38C12 24 20 12 36 8M18 36C19 26 27 15 42 12" fill="none" stroke="${lighter(hair, 0.3)}" stroke-width="0.8" stroke-linecap="round" opacity="0.5"/>`}<ellipse cx="25" cy="37.5" rx="3.6" ry="5.6" fill="${lighter(skin, 0.06)}" stroke="${darker(skin, 0.45)}" stroke-width="0.9"/><path d="M24 35q2.6 -0.5 2.2 3" fill="none" stroke="${darker(skin, 0.34)}" stroke-width="0.8" stroke-linecap="round"/><ellipse cx="45" cy="31.5" rx="1.35" ry="2.1" fill="${ink}"/><path d="M41.5 26Q45 23.8 48.3 25.6" fill="none" stroke="${darker(hair, 0.2)}" stroke-width="1.5" stroke-linecap="round"/><path d="M46 50.6Q48.5 51.2 50.6 50" fill="none" stroke="${mix(darker(skin, 0.4), '#a8433f', 0.35)}" stroke-width="1.3" stroke-linecap="round"/>`;
}

/** Hand at the end of an arm; angle 0 points right. fist draws curled fingers for holding something. */
export function handSide(id, x, y, angle, { skin = SKIN, fist = false, flip = 1 } = {}) {
  const line = (d) => `<path d="${d}" fill="none" stroke="${darker(skin, 0.4)}" stroke-width="0.9" stroke-linecap="round" opacity="0.75"/>`;
  const body = fist
    ? form(`${id}-a`, smooth([[-3, -5.5], [6, -7.5], [14, -7], [18, -2], [17, 5], [10, 8.5], [1, 7], [-3, 4.5]]), skin, { depth: 3.5, sw: 1.1 }) + line('M8 -2.5H17M7.5 1.5H17.5M8 5H15')
    : form(`${id}-t`, limbPath([[1, 4, 6], [8, 8.5, 4.8], [14, 9.5, 3.6]]), skin, { depth: 2, sw: 1 }) + form(`${id}-a`, smooth([[-4, -5], [5, -6.5], [13, -6], [22, -4.2], [27, -1.4], [26, 2], [18, 4], [9, 5.5], [-3, 5]]), skin, { depth: 3.2, sw: 1.1 }) + line('M14 -2.4L25 -1M14 1L23.5 1.6');
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(angle)}) scale(1 ${flip})">${body}</g>`;
}
const footSide = (id, x, y, angle, { skin, shoe }) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(angle)})">${form(id, smooth([[-8, -6], [0, -9], [8, -6], [18, 4], [32, 10], [40, 15], [38, 20], [24, 21], [6, 20.5], [-8, 21], [-13, 16], [-11, 5]]), shoe ?? skin, { depth: 5, sw: 1.2 })}${shoe ? '<path d="M-11 19.5H38" stroke="#eef1f3" stroke-width="3.2" stroke-linecap="round"/>' : `<path d="M34 12.5v3.5M30 11v3" stroke="${darker(skin, 0.4)}" stroke-width="0.8" stroke-linecap="round" opacity="0.6"/>`}</g>`;
/** Elbow or knee for a limb reaching from a to b with segment lengths l1 and l2. side picks which way it bends. */
export function bend(a, b, l1, l2, side = 1) {
  const dx = b[0] - a[0]; const dy = b[1] - a[1]; const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5); const t = Math.atan2(dy, dx) + side * Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  return [f1(a[0] + l1 * Math.cos(t)), f1(a[1] + l1 * Math.sin(t))];
}
export const SHOULDER = [21, 93];
/** Arm joints for a hand at wrist, keeping the arm its true length. */
export const reach = (wrist, side = 1, o = {}) => ({ elbow: bend(SHOULDER, wrist, 73, 56, side), wrist, ...o });
const deg = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
const at = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Upper arm, forearm, hand and sleeve. The two arm segments share one outline, so a bent elbow has no crease line. */
export function sideArm(s, id, g, { skin = SKIN, shirt = null, flip = 1 } = {}) {
  const across = (a, b) => (Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? [0, 0, 0, 1] : [0, 0, 1, 0]);
  const upper = [[...SHOULDER, 21], [...at(SHOULDER, g.elbow, 0.5), 18.5], [...g.elbow, 15]]; const lower = [[...g.elbow, 15], [...at(g.elbow, g.wrist, 0.35), 15], [...g.wrist, 9.8]];
  const tone = (c, axis) => s.linear([[0, lighter(c, 0.16)], [0.45, c], [1, darker(c, 0.1)]], axis); const ds = [limbPath(upper), limbPath(lower)];
  const blend = (c, r) => `<circle cx="${SHOULDER[0]}" cy="${SHOULDER[1] - 2}" r="${r}" fill="${s.radial([[0, c], [0.72, c], [1, c, 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;
  return `${ds.map((d) => `<path d="${d}" fill="none" stroke="${darker(skin, 0.5)}" stroke-width="2.4" stroke-linejoin="round"/>`).join('')}<path d="${ds[0]}" fill="${tone(skin, across(SHOULDER, g.elbow))}"/><path d="${ds[1]}" fill="${tone(skin, across(g.elbow, g.wrist))}"/>${handSide(`${id}h`, ...g.wrist, g.hand ?? deg(g.elbow, g.wrist), { skin, fist: g.fist, flip })}${shirt ? `${limbForm(`${id}s`, [[...SHOULDER, 24], [...at(SHOULDER, g.elbow, 0.3), 23.5], [...at(SHOULDER, g.elbow, 0.56), 22.5]], shirt, { depth: 4 })}${blend(shirt, 15)}` : blend(skin, 13.5)}`;
}
/** Joints of the plain standing pose. Feet rest on y = 400. */
export const STAND = { arm: { elbow: [20, 166], wrist: [27, 222] }, leg: { knee: [24, 300], ankle: [19, 379] } };
/**
 * Side-view person. arm and leg (and farArm, farLeg) give joints; parts drawn over the body but under the near arm go in between.
 * wear: 'shirt' (shirt and shorts), 'towel' (bare chest and a towel), or 'bust' (nothing below the hips).
 */
export function profile(s, key, o = {}) {
  const { skin = SKIN, hair = HAIR, style = 'short', shirt = '#6f94bf', shorts = '#4f6077', wear = 'shirt', arm = STAND.arm, leg = STAND.leg, farArm = null, farLeg = null, between = '', over = '', shoe = null, headTilt = 0, armFlip = 1 } = o;
  const id = `${s.name}-${key}`; const bare = wear === 'towel'; const hip = [22, 212]; const back = darker(skin, 0.1);
  const legArt = (g, tag, c, cloth) => {
    const mid = at(hip, g.knee, 0.5); const calf = at(g.knee, g.ankle, 0.3); const bend = deg(g.knee, g.ankle); const n = [-Math.sin((bend * Math.PI) / 180), Math.cos((bend * Math.PI) / 180)];
    const hem = at(hip, g.knee, 0.46);
    return footSide(`${id}-${tag}f`, g.ankle[0], g.ankle[1], g.foot ?? bend - 90, { skin: c, shoe }) + limbForm(`${id}-${tag}`, [[...hip, 41], [...mid, 34], [...g.knee, 26], [calf[0] + n[0] * 2.5, calf[1] + n[1] * 2.5, 26], [...at(g.knee, g.ankle, 0.68), 18], [...g.ankle, 13.5]], c)
      + (wear === 'shirt' ? limbForm(`${id}-${tag}s`, [[...hip, 45], [...at(hip, hem, 0.6), 42], [...hem, 39]], cloth) : '');
  };
  const armArt = (g, tag, c, cloth) => sideArm(s, `${id}-${tag}`, g, { skin: c, shirt: bare ? null : cloth, flip: armFlip });
  const torso = smooth([[31, 73], [36, 80], [42, 94], [45.5, 112], [44, 134], [41.5, 156], [42.5, 178], [43.5, 198], [42, 214], [24, 219], [4, 214], [0, 200], [3, 182], [6.5, 164], [4, 142], [0.5, 120], [1, 100], [6, 84], [13, 73], [22, 76]]);
  const head = `<g transform="rotate(${headTilt} 22 66)">${headSide(s, `${id}-h`, { skin, hair, style })}</g>`;
  const towel = bare ? form(`${id}-tw`, limbPath([[hip[0] - 1, hip[1] - 12, 48], [...at(hip, leg.knee, 0.25), 45], [...at(hip, leg.knee, 0.66), 38]]), '#f2efe8', { depth: 8, sw: 1.2 }) : '';
  return `${farArm ? armArt(farArm, 'b', back, darker(shirt, 0.14)) : ''}${farLeg && wear !== 'bust' ? legArt(farLeg, 'm', back, darker(shorts, 0.14)) : ''}${head}${wear === 'bust' ? '' : legArt(leg, 'l', skin, shorts)}${form(`${id}-t`, torso, bare ? skin : shirt, { depth: 10, sw: 1.3 })}${bare ? '' : `<path d="M12.5 75Q22 83 32.5 75" fill="none" stroke="${darker(shirt, 0.3)}" stroke-width="3.6" stroke-linecap="round"/>`}${towel}${between}${armArt(arm, 'a', skin, shirt)}${over}`;
}
/** The standing side view laid on its back: the surface is y = 0, the head is at x = 0 and the feet are near x = 400. */
export const lyingProfile = (s, key, o = {}) => `<g transform="rotate(-90)">${profile(s, key, { arm: { elbow: [17, 166], wrist: [17, 224] }, leg: { knee: [21, 302], ankle: [15, 382], foot: -6 }, ...o })}</g>`;

/**
 * Skin parts drawn as one piece: a shared outline round all of them, then soft shading on each, so fingers join the hand without seams.
 * Each part is a limbPath point list; flat: true leaves the first end square, for limbs that are cut off by the frame.
 */
export function skinParts(s, parts, color = SKIN, { sw = 1.3, axis = [0, 0, 0, 1], under = '' } = {}) {
  const ds = parts.map((q) => q.d ?? (q.pts ? limbPath(q.pts, { start: !q.flat }) : limbPath(q)));
  const paint = s.linear([[0, axis[2] ? color : lighter(color, 0.3)], [0.4, axis[2] ? lighter(color, 0.12) : color], [1, darker(color, 0.15)]], axis);
  return `${ds.map((d) => `<path d="${d}" fill="${darker(color, 0.5)}" stroke="${darker(color, 0.5)}" stroke-width="${sw * 2}" stroke-linejoin="round"/>`).join('')}${under}${ds.map((d, i) => `<path d="${d}" fill="${parts[i].d ? color : paint}"/>`).join('')}`;
}
/** Back of a relaxed hand in real proportions, wrist at (x, y), pointing along angle. k = 1 is about 98 long and 43 across. */
export function handBack(x, y, angle = 0, k = 1, flip = 1) {
  const c = Math.cos((angle * Math.PI) / 180); const n = Math.sin((angle * Math.PI) / 180);
  const to = ([u, v, w]) => { const a = u * k; const b = v * k * flip; return [x + a * c - b * n, y + a * n + b * c, ...(w ? [w * k] : [])]; };
  const parts = [
    [[12, 12, 14], [26, 24, 13], [42, 31, 11], [56, 33, 8.5]],
    [[44, -16, 9.5], [64, -20, 9], [80, -20, 7]], [[46, -6, 11], [74, -8, 10], [94, -7, 7.8]], [[46, 5, 11.5], [76, 4.5, 10.5], [98, 6, 8]], [[44, 15, 11], [72, 17, 10.2], [90, 20, 7.8]],
    [[-6, 0, 30], [10, 0, 33], [28, 0, 41], [44, 0, 42], [50, 0, 38]],
  ].map((q) => q.map(to));
  const ink = darker(SKIN, 0.36); const mark = (d) => d.map((q, i) => { const [a, b] = to(q); return `${i ? 'L' : 'M'}${f1(a)} ${f1(b)}`; }).join('');
  const creases = [[[58, -21], [59, -16]], [[66, -11], [67, -4]], [[67, 1], [68, 8]], [[64, 13], [64, 20]]].map(mark).join('');
  const nails = [[80.5, -20, 5], [94.5, -7, 5.6], [98.5, 6, 5.8], [90.5, 20.3, 5.6], [57, 33, 6]].map(([u, v, w]) => { const [a, b] = to([u, v]); return `<ellipse cx="${f1(a)}" cy="${f1(b)}" rx="${f1(w * 0.62 * k)}" ry="${f1(w * 0.46 * k)}" transform="rotate(${angle} ${f1(a)} ${f1(b)})" fill="${lighter(SKIN, 0.5)}" stroke="${ink}" stroke-width="0.6"/>`; }).join('');
  return { parts, detail: `<path d="${creases}" fill="none" stroke="${ink}" stroke-width="${f1(1.1 * Math.max(k, 0.7))}" stroke-linecap="round" opacity="0.7"/>${nails}` };
}
/** Half-height of the forearm() arm at x, for straps that wrap it. */
export const forearmHalf = (x) => { const P = [[0, 26], [45, 25], [95, 19.5], [136, 15], [160, 20]]; const i = Math.max(1, P.findIndex((q) => q[0] >= x)); const [a, b] = [P[i - 1], P[i]]; return a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1]); };
/** Forearm from the left edge and a relaxed hand, centred on y = 120 + dy. The wrist is at x = 136. */
export function forearm(s, dy = 0) {
  const y = 120 + dy; const h = handBack(136, y, 0);
  return `${skinParts(s, [...h.parts, { pts: [[3, y, 52], [45, y, 50], [95, y, 39], [128, y, 30.5], [140, y, 30]], flat: true }])}${h.detail}`;
}
/** Crop to a frame, for close-ups. */
export const crop = (id, x, y, w, h, body) => `<clipPath id="soft-crop-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#soft-crop-${id})">${body}</g>`;
