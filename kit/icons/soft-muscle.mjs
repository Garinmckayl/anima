/**
 * kit/icons/soft-muscle.mjs
 * Softly shaded skeletal muscle icon suite: whole-organ architectures (fusiform, biceps, bipennate, bone attachment,
 * atrophy), histological cross-sections (fibre-type mosaic, myosteatosis/fibrosis), and cellular ultrastructure
 * (single myofibre, satellite cell niche, T-tubule/SR triad, neuromuscular junction).
 * Plain paths, clipPaths and gradients only (PowerPoint/Illustrator safe). Drawings are simplified and not to scale.
 */
import { tube, tree, smooth, spline, studio, lighter, darker, mix, art } from './soft.mjs';
import { mito } from './soft-kidney.mjs';

const rad = (d) => (d * Math.PI) / 180;
const f1 = (v) => Number(v.toFixed(1));
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const poly = (pts) => `M${pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}`;

/** Deterministic exact Voronoi cell clipped to a circle and inset for endomysium spacing, with rounded corners. */
function voronoiCell(seed, others, radius, inset = 2.4, corner = 4.2) {
  // Start with a 24-gon approximation of the bounding circle of given radius.
  let P = Array.from({ length: 24 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 24;
    return [radius * Math.cos(a), radius * Math.sin(a)];
  });
  const clip = (pts, nx, ny, c) => {
    const out = [];
    for (let i = 0; i < pts.length; i += 1) {
      const A = pts[i]; const B = pts[(i + 1) % pts.length];
      const da = A[0] * nx + A[1] * ny - c;
      const db = B[0] * nx + B[1] * ny - c;
      if (da <= 0) out.push(A);
      if ((da <= 0 && db > 0) || (da > 0 && db <= 0)) {
        const t = da / (da - db);
        out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]);
      }
    }
    return out;
  };
  for (const o of others) {
    const dx = o[0] - seed[0]; const dy = o[1] - seed[1];
    const len = Math.hypot(dx, dy);
    if (len < 1e-3) continue;
    const nx = dx / len; const ny = dy / len;
    const mid = [(seed[0] + o[0]) / 2 - nx * inset, (seed[1] + o[1]) / 2 - ny * inset];
    P = clip(P, nx, ny, mid[0] * nx + mid[1] * ny);
    if (P.length < 3) return null;
  }
  // Round polygon corners cleanly with quadratic Beziers.
  let d = '';
  for (let i = 0; i < P.length; i += 1) {
    const prev = P[(i - 1 + P.length) % P.length];
    const curr = P[i];
    const next = P[(i + 1) % P.length];
    const l1 = Math.hypot(curr[0] - prev[0], curr[1] - prev[1]);
    const l2 = Math.hypot(next[0] - curr[0], next[1] - curr[1]);
    const r1 = Math.min(corner, l1 * 0.42);
    const r2 = Math.min(corner, l2 * 0.42);
    const p1 = [curr[0] - ((curr[0] - prev[0]) / (l1 || 1)) * r1, curr[1] - ((curr[1] - prev[1]) / (l1 || 1)) * r1];
    const p2 = [curr[0] + ((next[0] - curr[0]) / (l2 || 1)) * r2, curr[1] + ((next[1] - curr[1]) / (l2 || 1)) * r2];
    d += (i === 0 ? `M${f1(p1[0])} ${f1(p1[1])}` : `L${f1(p1[0])} ${f1(p1[1])}`) + `Q${f1(curr[0])} ${f1(curr[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return { d: `${d}Z`, pts: P };
}

/** Shared helper for a fusiform skeletal muscle belly + feathered aponeuroses + taut tendons along local x in [-L, L]. */
function fusiformBody(s, id, { L = 142, bellyScale = 1, bowAmp = -8.5, skew = 2.6, palette = 'healthy' } = {}) {
  const bow = (u) => bowAmp * Math.max(0, 1 - u * u) ** 1.35 + skew * u * (1 - u * u);
  const pt = (u, v) => [u * L, v + bow(u)];
  const bellyR = (u) => {
    const us = u + 0.045 * (1 - u * u);
    const t = Math.abs(us) / 0.67;
    return t >= 1 ? 0 : 37.5 * bellyScale * (1 - t * t) ** 1.42;
  };
  const tendonR = (u) => {
    const a = Math.abs(u);
    const collar = a < 0.72 ? 1.8 * (1 - a / 0.72) : 0;
    const taper = a > 0.72 ? -1.4 * ((a - 0.72) / 0.28) : 0;
    const base = (u < 0 ? 7.4 : 6.7) * (0.78 + 0.22 * bellyScale) + collar + taper;
    const tip = a > 0.94 ? Math.sqrt(Math.max(0, 1 - ((a - 0.94) / 0.06) ** 2)) : 1;
    return base * (0.22 + 0.78 * tip);
  };
  const halfW = (u) => bellyR(u) + tendonR(u);
  const topV = (u) => -halfW(u) * (1 + 0.07 * Math.max(0, 1 - (u / 0.72) ** 2));
  const botV = (u) => halfW(u) * (1 - 0.07 * Math.max(0, 1 - (u / 0.72) ** 2));
  const streamV = (u, f) => topV(u) + ((f + 1) / 2) * (botV(u) - topV(u));

  const U = range(-1, 1, 76);
  const UB = range(-0.74, 0.74, 52);
  const shapeOf = (us) => `${poly([...us.map((u) => pt(u, topV(u))), ...[...us].reverse().map((u) => pt(u, botV(u)))])}Z`;
  const fullOutline = shapeOf(U);
  const bellyOutline = shapeOf(UB);

  const pal = palette === 'atrophy'
    ? { hi: '#dfb2a6', peak: '#e8c4b8', mid: '#bf7971', dark: '#995858', deep: '#82464b', rim: '#b47474', groove: '#6d393f', crest: '#f5ded6', base: '#bf7971' }
    : { hi: '#e88f84', peak: '#f3aa9d', mid: '#cf5850', dark: '#a43740', deep: '#92303c', rim: '#be585c', groove: '#6c202c', crest: '#fad9ce', base: '#cf5a52' };

  const tendonGrad = s.linear([[0, '#f0e8de'], [0.24, '#ffffff'], [0.54, '#e5dbce'], [0.84, '#bdb0a9'], [1, '#afa09c']], [0, 0, 0, 1]);
  const tendons = [-1, 1].map((dir) => {
    const us = dir < 0 ? range(-1, -0.50, 24) : range(0.50, 1, 24);
    const fibres = [-0.62, -0.26, 0.12, 0.50].map((f, idx) => {
      const seg = range(0.54, 0.96, 14).map((a) => pt(dir * a, streamV(dir * a, f)));
      return `<path d="${poly(seg)}" fill="none" stroke="#968786" stroke-width="${idx === 1 ? 1.0 : 0.85}" stroke-linecap="round" opacity="0.48"/>`
        + `<path d="${poly(seg.map(([x, y]) => [x, y - 1.05]))}" fill="none" stroke="#ffffff" stroke-width="0.95" stroke-linecap="round" opacity="0.72"/>`;
    }).join('');
    return `<path d="${shapeOf(us)}" fill="${tendonGrad}"/>${fibres}`;
  }).join('');

  const bellyGrad = s.linear([[0, pal.hi], [0.17, pal.peak], [0.46, pal.mid], [0.76, pal.dark], [0.91, pal.deep], [1, pal.rim]], [0, 0, 0, 1]);

  const fs = (palette === 'atrophy' ? [-68, -42, -16, 10, 38, 66] : [-74, -54, -34, -15, 3, 21, 39, 57, 74]).map((d) => Math.sin(rad(d)));
  const fascicleBands = fs.slice(0, -1).map((f0, i) => {
    const f1v = fs[i + 1];
    const fMid = (f0 + f1v) / 2;
    const fLitA = f0 + (f1v - f0) * 0.12;
    const fLitB = f0 + (f1v - f0) * 0.48;
    const lit = Math.max(0, 1 - (fMid + 1) / 2);
    const rib = `${poly([...UB.map((u) => pt(u, streamV(u, fLitA))), ...[...UB].reverse().map((u) => pt(u, streamV(u, fLitB)))])}Z`;
    const tone = lit > 0.42 ? lighter(pal.peak, 0.30 * lit) : lighter(pal.mid, 0.24);
    return `<path d="${rib}" fill="${tone}" fill-opacity="${f1(0.11 + 0.25 * lit)}"/>`;
  }).join('');

  const grooves = fs.map((f, i) => {
    const pts = UB.map((u) => pt(u, streamV(u, f)));
    const edgeFade = 1 - 0.34 * Math.abs(f);
    const sw = f1(1.45 * edgeFade + 0.35);
    const lit = Math.max(0, 1 - (f + 1) / 2);
    const darkLine = `<path d="${poly(pts)}" fill="none" stroke="${pal.groove}" stroke-width="${sw}" stroke-linecap="round" opacity="${f1(0.36 + 0.24 * edgeFade)}"/>`;
    const rimPts = UB.map((u) => pt(u, streamV(u, f) + 1.5 * edgeFade));
    const rimLine = `<path d="${poly(rimPts)}" fill="none" stroke="${pal.crest}" stroke-width="${f1(0.95 * edgeFade)}" stroke-linecap="round" opacity="${f1(0.16 + 0.36 * lit)}"/>`;
    let sub = '';
    if (i < fs.length - 1) {
      const fm = (f + fs[i + 1]) / 2;
      sub = `<path d="${poly(UB.map((u) => pt(u, streamV(u, fm))))}" fill="none" stroke="${pal.groove}" stroke-width="0.65" opacity="0.20"/>`;
    }
    return darkLine + rimLine + sub;
  }).join('');

  // Intramuscular adipose/fibrosis marbling streaks for atrophy variant.
  const marbling = palette === 'atrophy'
    ? [[-0.42, 0.32, -0.35], [-0.28, 0.45, 0.14], [-0.46, 0.18, 0.48], [-0.12, 0.44, -0.58]].map(([a, b, f]) => {
      const seg = range(a, b, 12).map((u) => pt(u, streamV(u, f)));
      return `<path d="${poly(seg)}" fill="none" stroke="#f5d98a" stroke-width="2.1" stroke-linecap="round" opacity="0.62"/>`
        + `<path d="${poly(seg)}" fill="none" stroke="#fff4cc" stroke-width="0.85" stroke-linecap="round" opacity="0.6"/>`;
    }).join('')
    : '';

  const aponeurosis = [-1, 1].map((dir) => {
    const slipF = [-1, -0.82, -0.62, -0.40, -0.20, 0.02, 0.22, 0.44, 0.64, 0.84, 1];
    const slipReach = [0.68, 0.54, 0.63, 0.41, 0.59, 0.37, 0.57, 0.43, 0.62, 0.53, 0.68];
    const outerArc = range(-1, 1, 12).map((f) => pt(dir * 0.78, streamV(dir * 0.78, f)));
    const innerFeathered = [];
    for (let i = slipF.length - 1; i >= 0; i -= 1) {
      const uTip = dir * (slipReach[i] + (dir > 0 ? 0.01 : -0.015));
      innerFeathered.push(pt(uTip, streamV(uTip, slipF[i])));
    }
    const d = `${poly([...outerArc, ...innerFeathered])}Z`;
    const axis = dir < 0 ? [0, 0, 1, 0] : [1, 0, 0, 0];
    const grad = s.linear([[0, '#ece3d7', 1], [0.24, '#f3e8de', 0.98], [0.58, '#f5dfd5', 0.62], [0.85, '#f4d3c8', 0.24], [1, '#f3cfc4', 0]], axis);
    const topUs = range(0.42, 0.78, 12).map((a) => dir * a);
    const topPoly = `${poly([...topUs.map((u) => pt(u, topV(u))), ...[...topUs].reverse().map((u) => pt(u, streamV(u, -0.18)))])}Z`;
    const apoHi = `<path d="${topPoly}" fill="${s.linear([[0, '#ffffff', 0.45], [0.55, '#ffffff', 0.22], [1, '#ffffff', 0]], axis)}"/>`;
    const botPoly = `${poly([...topUs.map((u) => pt(u, streamV(u, 0.14))), ...[...topUs].reverse().map((u) => pt(u, botV(u)))])}Z`;
    const apoShade = `<path d="${botPoly}" fill="${s.linear([[0, '#8d6d75', 0.38], [0.6, '#8d6d75', 0.20], [1, '#8d6d75', 0]], axis)}"/>`;
    const gleams = [-0.64, -0.40, -0.16, 0.06, 0.30, 0.56].map((f, idx) => {
      const reach = idx % 2 ? 0.38 : 0.46;
      const pts = range(0, 1, 10).map((t) => { const u = dir * (0.76 - (0.76 - reach) * t); return pt(u, streamV(u, f)); });
      return `<path d="${poly(pts)}" fill="none" stroke="#fffcf8" stroke-width="${idx % 2 ? 1.35 : 0.95}" stroke-linecap="round" opacity="${idx < 3 ? 0.68 : 0.36}"/>`;
    }).join('');
    return `<path d="${d}" fill="${grad}"/>${apoHi}${apoShade}${gleams}`;
  }).join('');

  const [hx, hy] = pt(-0.06, -21 * bellyScale);
  const specGlow = `<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="${f1(64)}" ry="${f1(15 * bellyScale)}" fill="${s.radial([[0, '#ffffff', 0.30], [0.55, '#ffe8e0', 0.12], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;
  const [sx, sy] = pt(0.01, 29 * bellyScale);
  const coreShade = `<ellipse cx="${f1(sx)}" cy="${f1(sy)}" rx="${f1(70)}" ry="${f1(17 * bellyScale)}" fill="${s.radial([[0, '#441328', 0.22], [0.6, '#5c1d32', 0.09], [1, '#5c1d32', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;

  const tendonStroke = `<path d="${fullOutline}" fill="none" stroke="${darker('#d6cbc0', 0.50)}" stroke-width="1.45" stroke-linejoin="round"/>`;
  const bellyTop = UB.slice(4, -4).map((u) => pt(u, topV(u)));
  const bellyBot = UB.slice(4, -4).map((u) => pt(u, botV(u)));
  const bellyStroke = `<path d="${poly(bellyTop)}" fill="none" stroke="${darker(pal.base, 0.50)}" stroke-width="1.5" stroke-linecap="round"/><path d="${poly(bellyBot)}" fill="none" stroke="${darker(pal.base, 0.50)}" stroke-width="1.5" stroke-linecap="round"/>`;

  return {
    fullOutline,
    svg: `<clipPath id="soft-${id}-full"><path d="${fullOutline}"/></clipPath>`
      + `<clipPath id="soft-${id}-belly"><path d="${bellyOutline}"/></clipPath>`
      + `<g clip-path="url(#soft-${id}-full)">${tendons}</g>`
      + `<path d="${bellyOutline}" fill="${bellyGrad}"/>`
      + `<g clip-path="url(#soft-${id}-belly)">${fascicleBands}${grooves}${marbling}${specGlow}${coreShade}</g>`
      + `<g clip-path="url(#soft-${id}-full)">${aponeurosis}</g>`
      + tendonStroke + bellyStroke,
  };
}

/** 1. Whole skeletal muscle: fusiform striated belly tapering through feathered aponeuroses into fibrous tendons. */
export function skeletalMuscle() {
  const s = studio('smu');
  const m = fusiformBody(s, 'smu');
  return art(240, 240, s, `<g transform="translate(123 123) rotate(-42)">${m.svg}</g>`);
}

/** 2. Biceps brachii: two proximal heads (long and short) merging into a single distal tendon. */
export function muscleBiceps() {
  const s = studio('smb');
  const head = (key, { offsetY, tipY, bellyW, len, arch, darken = 0 }) => {
    const pt = (u, v) => {
      // Merge smoothly toward the single distal tendon at u -> -1; separate toward proximal heads at u -> +1.
      const split = Math.max(0, (u + 0.45) / 1.45) ** 1.35;
      const tipSpread = Math.max(0, (u - 0.35) / 0.65) ** 1.6;
      const cy = offsetY * split + tipY * tipSpread + arch * Math.max(0, 1 - u * u) ** 1.4;
      return [u * len, cy + v];
    };
    const bR = (u) => {
      const t = Math.abs(u + 0.04) / 0.66;
      return t >= 1 ? 0 : bellyW * (1 - t * t) ** 1.35;
    };
    const tR = (u) => {
      const a = Math.abs(u);
      const base = u < 0 ? 7.2 : 5.6;
      const tip = a > 0.94 ? Math.sqrt(Math.max(0, 1 - ((a - 0.94) / 0.06) ** 2)) : 1;
      return base * (0.24 + 0.76 * tip);
    };
    const hW = (u) => bR(u) + tR(u);
    const stream = (u, f) => pt(u, f * hW(u));
    const U = range(-1, 1, 60);
    const UB = range(-0.72, 0.70, 44);
    const shape = (us) => `${poly([...us.map((u) => stream(u, -1)), ...[...us].reverse().map((u) => stream(u, 1))])}Z`;
    const full = shape(U);
    const belly = shape(UB);

    const tGrad = s.linear([[0, '#f2ebe1'], [0.26, '#ffffff'], [0.58, '#e3d8ca'], [1, '#b5a6a0']], [0, 0, 0, 1]);
    const cMid = darken ? darker('#cf5850', darken) : '#cf5850';
    const bGrad = s.linear([[0, lighter(cMid, 0.30)], [0.22, lighter(cMid, 0.44)], [0.52, cMid], [0.84, darker(cMid, 0.34)], [1, darker(cMid, 0.20)]], [0, 0, 0, 1]);

    const fs = [-68, -42, -16, 12, 40, 68].map((d) => Math.sin(rad(d)));
    const grooves = fs.map((f, i) => {
      const pts = UB.map((u) => stream(u, f));
      const lit = Math.max(0, 1 - (f + 1) / 2);
      const darkL = `<path d="${poly(pts)}" fill="none" stroke="#6c202c" stroke-width="1.2" stroke-linecap="round" opacity="0.48"/>`;
      const hiL = `<path d="${poly(pts.map(([x, y]) => [x, y + 1.3]))}" fill="none" stroke="#fad9ce" stroke-width="0.85" stroke-linecap="round" opacity="${f1(0.14 + 0.32 * lit)}"/>`;
      const sub = i < fs.length - 1 ? `<path d="${poly(UB.map((u) => stream(u, (f + fs[i + 1]) / 2)))}" fill="none" stroke="#852933" stroke-width="0.6" opacity="0.2"/>` : '';
      return darkL + hiL + sub;
    }).join('');

    const apo = [-1, 1].map((dir) => {
      const slipF = [-1, -0.68, -0.35, 0, 0.35, 0.68, 1];
      const slipR = [0.68, 0.48, 0.61, 0.42, 0.59, 0.47, 0.68];
      const outer = range(-1, 1, 8).map((f) => stream(dir * 0.78, f));
      const inner = slipF.slice().reverse().map((f, idx) => stream(dir * slipR[slipR.length - 1 - idx], f));
      const axis = dir < 0 ? [0, 0, 1, 0] : [1, 0, 0, 0];
      const grad = s.linear([[0, '#ece3d7', 1], [0.28, '#f3e8de', 0.96], [0.68, '#f5ddd3', 0.48], [1, '#f3cfc4', 0]], axis);
      const gleams = [-0.46, 0, 0.46].map((f, idx) => {
        const pts = range(0, 1, 8).map((t) => stream(dir * (0.76 - 0.31 * t), f));
        return `<path d="${poly(pts)}" fill="none" stroke="#fffcf8" stroke-width="${idx === 1 ? 1.25 : 0.9}" stroke-linecap="round" opacity="${idx < 2 ? 0.62 : 0.32}"/>`;
      }).join('');
      return `<path d="${poly([...outer, ...inner])}Z" fill="${grad}"/>${gleams}`;
    }).join('');

    const tFibres = [-0.45, 0.05, 0.5].flatMap((f) => [-1, 1].map((dir) => {
      const seg = range(0.56, 0.95, 10).map((a) => stream(dir * a, f));
      return `<path d="${poly(seg)}" fill="none" stroke="#968786" stroke-width="0.85" stroke-linecap="round" opacity="0.45"/>`
        + `<path d="${poly(seg.map(([x, y]) => [x, y - 0.95]))}" fill="none" stroke="#ffffff" stroke-width="0.85" stroke-linecap="round" opacity="0.68"/>`;
    })).join('');

    const [hx, hy] = stream(-0.06, -0.46);
    const spec = `<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="52" ry="10" fill="${s.radial([[0, '#ffffff', 0.28], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;

    const bellyTop = UB.slice(3, -3).map((u) => stream(u, -1));
    const bellyBot = UB.slice(3, -3).map((u) => stream(u, 1));
    return `<clipPath id="soft-smb-${key}-f"><path d="${full}"/></clipPath>`
      + `<clipPath id="soft-smb-${key}-b"><path d="${belly}"/></clipPath>`
      + `<path d="${full}" fill="${tGrad}"/>`
      + `<g clip-path="url(#soft-smb-${key}-f)">${tFibres}</g>`
      + `<path d="${belly}" fill="${bGrad}"/>`
      + `<g clip-path="url(#soft-smb-${key}-b)">${grooves}${spec}</g>`
      + `<g clip-path="url(#soft-smb-${key}-f)">${apo}</g>`
      + `<path d="${full}" fill="none" stroke="${darker('#d6cbc0', 0.50)}" stroke-width="1.35" stroke-linejoin="round"/>`
      + `<path d="${poly(bellyTop)}" fill="none" stroke="${darker('#cf5a52', 0.50)}" stroke-width="1.4" stroke-linecap="round"/>`
      + `<path d="${poly(bellyBot)}" fill="none" stroke="${darker('#cf5a52', 0.50)}" stroke-width="1.4" stroke-linecap="round"/>`;
  };

  // Back/lower short head painted first, front/upper long head layered cleanly over it with septum overlap.
  const shortHead = head('sh', { offsetY: 13.5, tipY: 11, bellyW: 21.5, len: 134, arch: 3.5, darken: 0.10 });
  const longHead = head('lh', { offsetY: -12, tipY: -12.5, bellyW: 23.5, len: 142, arch: -6.5, darken: 0 });
  return art(240, 240, s, `<g transform="translate(120 124) rotate(-42)">${shortHead}${longHead}</g>`);
}

/** 3. Bipennate skeletal muscle: oblique crimson fascicles fanning from a glistening central tendon septum. */
export function musclePennate() {
  const s = studio('smp');
  const L = 136;
  const pt = (u, v) => [u * L, v];
  // Leaf-like bipennate belly wider toward mid-belly, tapering smoothly to a rounded proximal crown and distal tendon.
  const bellyR = (u) => {
    if (u < -0.68 || u > 0.90) return 0;
    const t = (u - 0.11) / 0.79;
    const sCurve = Math.max(0, 1 - t * t);
    return 44.5 * sCurve ** 0.92 * (1 - 0.12 * t);
  };
  const tendR = (u) => {
    if (u > 0.65) return 0;
    const base = u < -0.64 ? 7.6 : 7.6 * Math.max(0, 1 - (u + 0.64) / 1.29);
    const tip = u < -0.94 ? Math.sqrt(Math.max(0, 1 - ((u + 0.94) / 0.06) ** 2)) : 1;
    return base * (0.24 + 0.76 * tip);
  };
  const outerR = (u) => Math.max(bellyR(u), tendR(u));
  const U = range(-1, 0.90, 76);
  const full = `${poly([...U.map((u) => pt(u, -outerR(u))), ...[...U].reverse().map((u) => pt(u, outerR(u)))])}Z`;

  const UB = range(-0.68, 0.90, 60);
  const wing = (sign) => {
    const outer = UB.map((u) => pt(u, sign * bellyR(u)));
    const mid = [...UB].reverse().map((u) => pt(u, 0));
    return `${poly([...outer, ...mid])}Z`;
  };

  // Upper wing (lit) and lower wing (slightly deeper shade) meet at the central aponeurosis.
  const topGrad = s.linear([[0, '#f2a89c'], [0.35, '#da6a5f'], [0.85, '#bd4848'], [1, '#9e353d']], [0, 0, 0, 1]);
  const botGrad = s.linear([[0, '#c6504a'], [0.32, '#d5635a'], [0.78, '#9f363f'], [1, '#b64f54']], [0, 0, 0, 1]);

  // Oblique feather-like fascicle bundles curving away from the central tendon at ~34 deg.
  const fascicles = [-1, 1].map((sign) => {
    let out = '';
    for (let k = 0; k < 11; k += 1) {
      const u0 = -0.58 + k * 0.128;
      const u1 = Math.min(0.84, u0 + 0.27);
      const rEdge = bellyR(u1);
      if (rEdge < 4) continue;
      const pts = range(0, 1, 10).map((t) => {
        const u = u0 + (u1 - u0) * t;
        const v = sign * (2.5 + (rEdge - 2.5) * (t ** 0.92) + 3.2 * Math.sin(Math.PI * t));
        return pt(u, v);
      });
      // Soft ridge highlight ribbon on the upper-left side of each oblique fascicle
      const hiPts = pts.map(([x, y]) => [x - 1.5, y - 1.4]);
      out += `<path d="${poly(pts)}" fill="none" stroke="#6c202c" stroke-width="1.55" stroke-linecap="round" opacity="0.54"/>`
        + `<path d="${poly(hiPts)}" fill="none" stroke="#fad9ce" stroke-width="1.15" stroke-linecap="round" opacity="${sign < 0 ? 0.52 : 0.28}"/>`;
      // Mid-fascicle fine myofiber line
      const midPts = range(0, 1, 8).map((t) => {
        const u = u0 + 0.064 + (u1 - u0) * t;
        const rM = bellyR(Math.min(0.85, u0 + 0.33));
        const v = sign * (2.5 + (rM - 2.5) * (t ** 0.92) + 2.6 * Math.sin(Math.PI * t));
        return pt(u, v);
      });
      if (u0 + 0.064 < 0.74) out += `<path d="${poly(midPts)}" fill="none" stroke="#852933" stroke-width="0.7" opacity="0.24"/>`;
    }
    return out;
  }).join('');

  // Central glistening ivory tendon septum tapering smoothly up through the midline of the muscle.
  const UT = range(-1, 0.78, 48);
  const centralR = (u) => {
    if (u < -0.62) return tendR(u);
    const t = (u + 0.62) / 1.40;
    return 7.8 * Math.max(0, 1 - t) ** 1.25 + 0.6;
  };
  const centralTendon = `${poly([...UT.map((u) => pt(u, -centralR(u))), ...[...UT].reverse().map((u) => pt(u, centralR(u)))])}Z`;
  const tGrad = s.linear([[0, '#f2ebe1'], [0.28, '#ffffff'], [0.6, '#e5dbce'], [1, '#b8aaa3']], [0, 0, 0, 1]);
  const tStrands = [-0.45, 0, 0.45].map((f) => {
    const seg = range(-0.96, 0.66, 20).map((u) => pt(u, f * centralR(u)));
    return `<path d="${poly(seg)}" fill="none" stroke="#968786" stroke-width="0.85" opacity="0.45"/>`
      + `<path d="${poly(seg.map(([x, y]) => [x, y - 0.9]))}" fill="none" stroke="#ffffff" stroke-width="0.9" opacity="0.68"/>`;
  }).join('');

  // Soft outer epimysial sheen along the upper-left curve and gentle lower-right shadow.
  const topSpec = `<ellipse cx="8" cy="-24" rx="68" ry="14" fill="${s.radial([[0, '#ffffff', 0.28], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;
  const botShade = `<ellipse cx="10" cy="28" rx="70" ry="15" fill="${s.radial([[0, '#441328', 0.22], [1, '#441328', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;

  const bellyEdge = UB.slice(2, -1);
  const bellyStroke = `<path d="${poly(bellyEdge.map((u) => pt(u, -bellyR(u))))}" fill="none" stroke="${darker('#cf5a52', 0.50)}" stroke-width="1.5" stroke-linecap="round"/>`
    + `<path d="${poly(bellyEdge.map((u) => pt(u, bellyR(u))))}" fill="none" stroke="${darker('#cf5a52', 0.50)}" stroke-width="1.5" stroke-linecap="round"/>`;

  return art(240, 240, s,
    `<g transform="translate(122 126) rotate(-42)">`
    + `<clipPath id="soft-smp-full"><path d="${full}"/></clipPath>`
    + `<clipPath id="soft-smp-top"><path d="${wing(-1)}"/></clipPath>`
    + `<clipPath id="soft-smp-bot"><path d="${wing(1)}"/></clipPath>`
    + `<path d="${wing(-1)}" fill="${topGrad}"/>`
    + `<path d="${wing(1)}" fill="${botGrad}"/>`
    + `<g clip-path="url(#soft-smp-top)">${fascicles}${topSpec}</g>`
    + `<g clip-path="url(#soft-smp-bot)">${fascicles}${botShade}</g>`
    + `<path d="${centralTendon}" fill="${tGrad}" stroke="${darker('#d6cbc0', 0.48)}" stroke-width="1.25" stroke-linejoin="round"/>`
    + `<g clip-path="url(#soft-smp-full)">${tStrands}</g>`
    + bellyStroke
    + '</g>');
}

/** 4. Skeletal muscle attached to a long bone via proximal and distal tendons (entheses). */
export function muscleBoneAttachment() {
  const s = studio('smbn');
  // Long bone running along the lower-right side of local x in [-136, 136], y centered around +22.
  const boneD = 'M-126 11C-134 3 -140 6 -138 17C-137 22 -134 25 -131 27C-135 30 -138 35 -134 42C-129 49 -119 46 -112 37C-104 33 -86 31 0 31C86 31 104 33 112 37C119 46 129 49 134 42C138 35 135 30 131 27C134 25 137 22 138 17C140 6 134 3 126 11C118 16 108 17 94 17H-94C-108 17 -118 16 -126 11Z';
  const boneGrad = s.linear([[0, '#fbf7ee'], [0.28, '#f3ebdc'], [0.68, '#dfd3bf'], [1, '#bfb19d']], [0, 0, 0, 1]);
  const boneShadow = `<ellipse cx="0" cy="21" rx="68" ry="6" fill="${s.radial([[0, '#5a433d', 0.22], [1, '#5a433d', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;

  // Muscle belly arched closely above the bone shaft, with both tendons gripping cleanly onto the bone surface.
  const m = fusiformBody(s, 'smbn', { L: 112, bellyScale: 0.78, bowAmp: -22, skew: 1.4 });
  // Subtle periosteal attachment flares where the tendons meet the bone shaft at x = +/-106, y = +17.
  const enthesis = [-1, 1].map((dir) => `<ellipse cx="${dir * 106}" cy="17.5" rx="12" ry="4.8" transform="rotate(${dir * 14} ${dir * 106} 17.5)" fill="${s.radial([[0, '#f6efe4', 0.94], [0.7, '#e2d7c8', 0.62], [1, '#e2d7c8', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`).join('');

  return art(240, 240, s,
    `<g transform="translate(120 124) rotate(-42)">`
    + `<path d="${boneD}" fill="${boneGrad}" stroke="${darker('#dfd3bf', 0.48)}" stroke-width="1.45" stroke-linejoin="round"/>`
    + `<path d="M-92 21H92" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>`
    + boneShadow
    + enthesis
    + `<g transform="translate(0 15)">${m.svg}</g>`
    + '</g>');
}

/** 5. Skeletal muscle atrophy (sarcopenia): shrunken paler marbled belly inside a dashed healthy-muscle reference contour. */
export function muscleAtrophy() {
  const s = studio('sma');
  const healthy = fusiformBody(s, 'sma-ref', { bellyScale: 1.0 });
  const wasted = fusiformBody(s, 'sma', { bellyScale: 0.50, palette: 'atrophy' });
  const ghost = `<path d="${healthy.fullOutline}" fill="#dfe4e8" fill-opacity="0.22" stroke="#8a97a3" stroke-width="2.3" stroke-dasharray="8 6" stroke-linejoin="round"/>`;
  // Subtle inward shrinkage arrows on upper-left and lower-right edges of the belly.
  const chevrons = `<path d="M-8 -46L0 -37L8 -46M-8 25L0 16L8 25" fill="none" stroke="#8a97a3" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`;
  return art(240, 240, s, `<g transform="translate(123 123) rotate(-42)">${ghost}${chevrons}${wasted.svg}</g>`);
}

/** Shared circular histological biopsy frame helper for muscle cross-section icons. */
function crossSectionSeeds() {
  const pts = [];
  const step = 33.5;
  for (let row = -3; row <= 3; row += 1) {
    for (let col = -3; col <= 3; col += 1) {
      const x = (col + (row % 2 ? 0.5 : 0)) * step + 4.2 * Math.sin(row * 3.7 + col * 5.3);
      const y = row * step * 0.87 + 4.0 * Math.cos(row * 4.9 - col * 3.1);
      if (Math.hypot(x, y) < 92) pts.push([x, y, row * 7 + col * 11]);
    }
  }
  return pts;
}

/** 6. Muscle cross-section: polygonal mosaic of Type I (oxidative), Type IIa and Type IIx fibres with peripheral myonuclei & capillaries. */
export function muscleCrossSection() {
  const s = studio('smx');
  const R = 104;
  const seeds = crossSectionSeeds();
  // Fibre-type palette: Type I (deep oxidative red), Type IIa (medium coral), Type IIx (paler glycolytic rose).
  const palette = ['#c94d48', '#de7a70', '#efb3a7'];
  const typeOf = (h) => { const m = ((h % 9) + 9) % 9; return m < 3 ? 0 : m < 6 ? 1 : 2; };

  const fibres = seeds.map((seed, idx) => {
    const others = seeds.filter((_, j) => j !== idx);
    const cell = voronoiCell(seed, others, R - 8, 2.3, 4.6);
    if (!cell) return '';
    const c = palette[typeOf(seed[2])];
    const fill = s.dome(c, { shine: 0.34, shade: 0.22 });
    // Subtle internal myofibril stippling inside each polygonal cross-section
    const dots = [[-6, -5], [5, -4], [-4, 6], [6, 5], [0, 0]].map(([dx, dy]) => `<circle cx="${f1(seed[0] + dx)}" cy="${f1(seed[1] + dy)}" r="1.15" fill="${darker(c, 0.28)}" opacity="0.34"/>`).join('');
    // Peripheral flattened myonucleus tucked tightly against one inner edge of the sarcolemma
    const v0 = cell.pts[idx % cell.pts.length];
    const v1 = cell.pts[(idx + 1) % cell.pts.length];
    const mx = (v0[0] + v1[0]) / 2; const my = (v0[1] + v1[1]) / 2;
    const toC = Math.hypot(seed[0] - mx, seed[1] - my) || 1;
    const nx = mx + ((seed[0] - mx) / toC) * 3.1;
    const ny = my + ((seed[1] - my) / toC) * 3.1;
    const rot = f1((Math.atan2(v1[1] - v0[1], v1[0] - v0[0]) * 180) / Math.PI);
    const nuc = `<ellipse cx="${f1(nx)}" cy="${f1(ny)}" rx="4.4" ry="1.8" transform="rotate(${rot} ${f1(nx)} ${f1(ny)})" fill="#64539e" stroke="#3f336d" stroke-width="0.55"/>`;
    return `<path d="${cell.d}" fill="${fill}" stroke="${darker(c, 0.45)}" stroke-width="1.1"/>${dots}${nuc}`;
  }).join('');

  // Tiny red capillary cross-sections tucked in the endomysial corners between fibres.
  const caps = [[-42, -24], [24, -46], [50, 12], [-18, 48], [-58, 24], [12, 6], [42, -16], [-12, -56]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="3.4" fill="#d9534f" stroke="#7d2329" stroke-width="0.75"/><circle cx="${x}" cy="${y}" r="1.4" fill="#fbe2dc"/>`).join('');

  const bg = `<circle cx="0" cy="0" r="${R}" fill="${s.radial([[0, '#fbf0ea'], [0.82, '#f2ddd3'], [1, '#dabbb0']], { cx: 0.42, cy: 0.36, r: 0.65 })}" stroke="#9a6c68" stroke-width="1.8"/>`;
  return art(240, 240, s, `<g transform="translate(120 120)">${bg}${fibres}${caps}</g>`);
}

/** 7. Myosteatosis & fibrosis cross-section: shrunken angular fibres with widened collagenous septa and infiltrating golden adipocytes. */
export function muscleCrossSectionFat() {
  const s = studio('smxf');
  const R = 104;
  const seeds = crossSectionSeeds();
  // Clusters of fat infiltration pockets
  const isFat = (x, y, h) => (x > 16 && y < 22 && ((h % 3) !== 0)) || (x < -14 && y > 18 && ((h % 3) !== 1)) || (((h % 7) + 7) % 7 === 0);
  const muted = ['#c46e66', '#d68f86', '#e6b8ae'];

  const bg = `<circle cx="0" cy="0" r="${R}" fill="${s.radial([[0, '#f5ece4'], [0.8, '#e8d8ce'], [1, '#d2bfb4']], { cx: 0.42, cy: 0.36, r: 0.65 })}" stroke="#957a74" stroke-width="1.8"/>`;
  // Fibrotic collagen bands weaving through the widened perimysium/endomysium
  const fibrosis = `<path d="M-86 -28C-40 -16 -12 -32 24 -8S72 18 92 8M-68 54C-24 26 12 36 46 58M-32 -86C-10 -44 -20 -4 8 42S46 78 60 84" fill="none" stroke="#c3cdd6" stroke-width="6.5" stroke-linecap="round" opacity="0.62"/>`
    + `<path d="M-86 -28C-40 -16 -12 -32 24 -8S72 18 92 8M-68 54C-24 26 12 36 46 58M-32 -86C-10 -44 -20 -4 8 42S46 78 60 84" fill="none" stroke="#eef3f7" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;

  const cells = seeds.map((seed, idx) => {
    const others = seeds.filter((_, j) => j !== idx);
    if (isFat(seed[0], seed[1], seed[2])) {
      // Plump golden-yellow intramuscular adipocyte sized to sit cleanly within its endomysial pocket
      const r = 11.4 + (idx % 3) * 1.1;
      const drop = s.ball(seed[0], seed[1], r, r * 0.94, '#f2cf6c', { sw: 1.1, shine: 0.65, shade: 0.16, rot: (idx * 29) % 90 });
      const inner = `<circle cx="${f1(seed[0] - 1)}" cy="${f1(seed[1] - 1)}" r="${f1(r * 0.78)}" fill="${s.radial([[0, '#fff7d6', 0.85], [0.65, '#f5d980', 0.3], [1, '#e0b346', 0]], { cx: 0.34, cy: 0.3, r: 0.7 })}"/>`;
      const nuc = `<ellipse cx="${f1(seed[0] + r * 0.72)}" cy="${f1(seed[1] + r * 0.42)}" rx="3.8" ry="1.6" transform="rotate(-38 ${f1(seed[0] + r * 0.72)} ${f1(seed[1] + r * 0.42)})" fill="#64539e" stroke="#3f336d" stroke-width="0.5"/>`;
      return drop + inner + nuc;
    }
    // Smaller, more angular atrophic myofibres with larger endomysial inset
    const cell = voronoiCell(seed, others, R - 10, 5.2, 2.8);
    if (!cell) return '';
    const c = muted[((seed[2] % 3) + 3) % 3];
    const v0 = cell.pts[idx % cell.pts.length];
    const v1 = cell.pts[(idx + 1) % cell.pts.length];
    const mx = (v0[0] + v1[0]) / 2; const my = (v0[1] + v1[1]) / 2;
    const toC = Math.hypot(seed[0] - mx, seed[1] - my) || 1;
    const rot = f1((Math.atan2(v1[1] - v0[1], v1[0] - v0[0]) * 180) / Math.PI);
    const nuc = `<ellipse cx="${f1(mx + ((seed[0] - mx) / toC) * 2.5)}" cy="${f1(my + ((seed[1] - my) / toC) * 2.5)}" rx="3.9" ry="1.6" transform="rotate(${rot} ${f1(mx + ((seed[0] - mx) / toC) * 2.5)} ${f1(my + ((seed[1] - my) / toC) * 2.5)})" fill="#64539e" stroke="#3f336d" stroke-width="0.5"/>`;
    return `<path d="${cell.d}" fill="${s.dome(c, { shine: 0.3, shade: 0.22 })}" stroke="${darker(c, 0.46)}" stroke-width="1.1"/>${nuc}`;
  }).join('');

  return art(240, 240, s,
    `<g transform="translate(120 120)">`
    + `<clipPath id="soft-smxf-clip"><circle cx="0" cy="0" r="${R - 1}"/></clipPath>`
    + bg
    + `<g clip-path="url(#soft-smxf-clip)">${fibrosis}${cells}</g>`
    + `<circle cx="0" cy="0" r="${R}" fill="none" stroke="#957a74" stroke-width="1.8"/>`
    + '</g>');
}

/** 8. Single skeletal muscle fibre (myofibre): striated cylindrical cell with peripheral myonuclei, peeled sarcolemma, internal myofibrils and mitochondria. */
export function myofiber() {
  const s = studio('smf');
  const R = 48; const k = 0.42; const x0 = 96; const x1 = 236;
  const body = `M${x0} ${-R}H${x1}A${f1(R * k)} ${R} 0 0 1 ${x1} ${R}H${x0}A${f1(R * k)} ${R} 0 0 1 ${x0} ${-R}Z`;
  const bodyGrad = s.linear([[0, '#ee9b90'], [0.22, '#f6b8ac'], [0.54, '#d15c53'], [0.86, '#9d363e'], [1, '#b44f53']], [0, 0, 0, 1]);

  // Alternating A-band (deep crimson) and I-band (pale rose) transverse sarcomere striations wrapping the cylinder.
  let bands = '';
  for (let x = x0 + 6; x < x1 + 14; x += 11) {
    bands += `<path d="M${x} ${-R}A${f1(R * k)} ${R} 0 0 1 ${x} ${R}" fill="none" stroke="#7d242e" stroke-width="4.4" opacity="0.48"/>`
      + `<path d="M${x + 5.5} ${-R}A${f1(R * k)} ${R} 0 0 1 ${x + 5.5} ${R}" fill="none" stroke="#fadcd2" stroke-width="2.0" opacity="0.32"/>`;
  }
  const spec = `<ellipse cx="168" cy="-26" rx="64" ry="11" fill="${s.radial([[0, '#ffffff', 0.30], [1, '#ffffff', 0]], { cx: 0.5, cy: 0.5, r: 0.5 })}"/>`;

  // Cut face and emerging cylindrical striated myofibrils on the left end.
  const face = `<ellipse cx="${x0}" cy="0" rx="${f1(R * k)}" ry="${R}" fill="${s.dome('#f3cfc2', { shine: 0.4, shade: 0.16 })}" stroke="#8a3d42" stroke-width="1.3"/>`;
  const r = 11.2;
  const fibrilPos = [[0, -28, 36], [-10, -10, 56], [10, -10, 26], [0, 8, 66], [-11, 24, 42], [11, 24, 24], [-1, -24, 18]].slice(0, 6);
  const fibrils = fibrilPos.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([dz, y, len]) => {
    const fx1 = x0 + dz * 0.55; const fx0 = fx1 - len;
    const fGrad = s.linear([[0, '#ee9b90'], [0.26, '#f6bcb0'], [0.6, '#cf5850'], [1, '#98343c']], [0, 0, 0, 1]);
    let fBands = '';
    for (let x = fx0 + 6; x < fx1; x += 6.2) fBands += `M${f1(x)} ${f1(y - r + 1)}A${f1(r * 0.48)} ${r} 0 0 1 ${f1(x)} ${f1(y + r - 1)}`;
    const dots = [[0, 0], [0, -5], [0, 5], [-2.2, -2.5], [2.2, -2.5], [-2.2, 2.5], [2.2, 2.5]].map(([a, b]) => `<circle cx="${f1(fx0 + a * 0.8)}" cy="${f1(y + b)}" r="1.0" fill="#8b2e36"/>`).join('');
    return `<path d="M${f1(fx0)} ${f1(y - r)}H${f1(fx1)}A${f1(r * 0.48)} ${r} 0 0 1 ${f1(fx1)} ${f1(y + r)}H${f1(fx0)}A${f1(r * 0.48)} ${r} 0 0 1 ${f1(fx0)} ${f1(y - r)}Z" fill="${fGrad}" stroke="#7d2f38" stroke-width="0.95"/>`
      + `<path d="${fBands}" fill="none" stroke="#78222c" stroke-width="1.7" opacity="0.52"/>`
      + `<ellipse cx="${f1(fx0)}" cy="${f1(y)}" rx="${f1(r * 0.48)}" ry="${r}" fill="${s.dome('#f2b5a8', { shine: 0.45, shade: 0.14 })}" stroke="#7d2f38" stroke-width="0.95"/>${dots}`;
  }).join('');

  // Translucent peeled-back sarcolemma membrane flap + flattened peripheral myonuclei + subsarcolemmal mitochondria.
  const flap = `<path d="M${x0 - 2} ${-R}C${x0 + 18} ${-R - 2} ${x0 + 36} ${-R - 18} ${x0 + 54} ${-R - 20}C${x0 + 44} ${-R - 4} ${x0 + 42} ${-R + 12} ${x0 + 28} ${-R + 18}C${x0 + 16} ${-R + 10} ${x0 + 6} ${-R + 4} ${x0 - 2} ${-R}Z" fill="${s.linear([[0, '#fdf2e6', 0.92], [1, '#e9c4b0', 0.85]], [0, 0, 1, 1])}" stroke="#a87668" stroke-width="1.15" stroke-linejoin="round"/>`;
  const nuclei = [[142, -39, -2], [202, -37, 2], [164, 38, 1], [218, 22, -4]].map(([x, y, rot]) => s.ball(x, y, 13.5, 4.4, '#6a5aa8', { rot, sw: 0.9, shine: 0.5 })).join('');
  const mitos = mito(s, 126, -26, 17, 7.5, -14) + mito(s, 190, 26, 16, 7.2, 10);

  return art(276, 168, s,
    `<g transform="translate(8 94) rotate(-8)">`
    + `<clipPath id="soft-smf-body"><path d="${body}"/></clipPath>`
    + `<path d="${body}" fill="${bodyGrad}"/>`
    + `<g clip-path="url(#soft-smf-body)">${bands}${spec}</g>`
    + `<path d="${body}" fill="none" stroke="${darker('#cf5850', 0.50)}" stroke-width="1.4"/>`
    + `${nuclei}${mitos}${face}${fibrils}${flap}`
    + '</g>');
}

/** 9. Muscle satellite cell (Pax7+ stem cell): spindle cell nestled between the golden basal lamina and striated myofibre sarcolemma. */
export function satelliteCell() {
  const s = studio('sms');
  // Striated myofibre forming the lower half, with a subtle cradle indentation beneath the satellite cell.
  const fibreTop = 'M10 108C46 108 66 108 86 112C108 117 152 117 174 112C194 108 214 108 250 108';
  const fibreD = `${fibreTop}V188H10Z`;
  const fibreGrad = s.linear([[0, '#e58378'], [0.26, '#d15a52'], [0.78, '#a63941'], [1, '#8c2c38']], [0, 0, 0, 1]);

  // Crisp sarcomere A/I bands + Z-lines inside the myofibre.
  let striations = '';
  for (let x = 22; x < 248; x += 18) {
    striations += `<rect x="${x}" y="106" width="8.5" height="84" fill="#7a232e" opacity="0.34"/>`
      + `<path d="M${x + 13} 106V190" stroke="#f7cfc4" stroke-width="1.3" opacity="0.35"/>`;
  }
  const fibreRows = [132, 152, 172].map((y) => `<path d="M10 ${y}H250" stroke="#75202b" stroke-width="1.1" opacity="0.32"/>`).join('');
  // Flattened peripheral myonucleus inside the myofibre for direct visual contrast with the satellite cell.
  const myoNuc = s.ball(60, 124, 18, 5.2, '#6a5aa8', { sw: 1, shine: 0.45 }) + s.ball(204, 125, 17, 5.0, '#6a5aa8', { sw: 1, shine: 0.45 });

  // Sarcolemma (pinkish-cream plasma membrane lining the top of the myofibre).
  const sarcolemma = `<path d="${fibreTop}" fill="none" stroke="#f5d5c6" stroke-width="4.2" stroke-linecap="round"/><path d="${fibreTop}" fill="none" stroke="#a65b55" stroke-width="1.15"/>`;

  // Plump spindle-shaped satellite cell with prominent oval nucleus sitting right on top of the sarcolemma.
  const satD = 'M72 103C86 76 106 60 130 60C154 60 174 76 188 103C172 111 152 113 130 113C108 113 88 111 72 103Z';
  const satCell = `<path d="${satD}" fill="${s.radial([[0, '#d8cdf2'], [0.48, '#a394d6'], [1, '#7161a8']], { cx: 0.38, cy: 0.28, r: 0.8 })}" stroke="#544587" stroke-width="1.35" stroke-linejoin="round"/>`
    + s.ball(130, 88, 25, 14.5, '#62529c', { sw: 1.0, shine: 0.48 })
    + s.ball(137, 90, 5.2, 4.0, '#3e3170', { sw: 0.5 });

  // Golden-amber translucent basal lamina arching tightly over the satellite cell and continuing along the fibre.
  const laminaD = 'M10 92C44 92 60 88 76 72C94 52 110 44 130 44C150 44 166 52 184 72C200 88 216 92 250 92L250 102C216 102 198 98 182 81C166 64 148 56 130 56C112 56 94 64 78 81C62 98 44 102 10 102Z';
  const lamina = `<path d="${laminaD}" fill="${s.linear([[0, '#fae8b0', 0.92], [0.5, '#ebd082', 0.88], [1, '#d1ad56', 0.92]], [0, 0, 0, 1])}" stroke="#9b7b35" stroke-width="1.25" stroke-linejoin="round"/>`;

  return art(260, 198, s,
    `<clipPath id="soft-sms-f"><path d="${fibreD}"/></clipPath>`
    + `<path d="${fibreD}" fill="${fibreGrad}"/>`
    + `<g clip-path="url(#soft-sms-f)">${striations}${fibreRows}${myoNuc}</g>`
    + `<path d="${fibreD}" fill="none" stroke="${darker('#cf5a52', 0.5)}" stroke-width="1.3"/>`
    + sarcolemma + satCell + lamina);
}

/** 10. T-tubule and sarcoplasmic reticulum triad: excitation-contraction coupling sleeve over a striated myofibril. */
export function myofiberTriad() {
  const s = studio('smt');
  // Underlying striated myofibril cylinder running horizontally across the lower two-thirds.
  const fibrilD = 'M14 82H246V190H14Z';
  const fibrilGrad = s.linear([[0, '#e6897f'], [0.22, '#f0a69b'], [0.55, '#cf5850'], [0.9, '#9c343d'], [1, '#b34c52']], [0, 0, 0, 1]);
  let bands = '';
  for (let x = 22; x < 244; x += 18) {
    bands += `<rect x="${x}" y="82" width="8.5" height="108" fill="#77212c" opacity="0.34"/>`
      + `<path d="M${x + 13} 82V190" stroke="#fad6cc" stroke-width="1.3" opacity="0.32"/>`;
  }
  const myofibril = `<path d="${fibrilD}" fill="${fibrilGrad}" stroke="${darker('#cf5850', 0.5)}" stroke-width="1.35"/><g clip-path="url(#soft-smt-fb)">${bands}</g>`;

  // Fenestrated sarcoplasmic reticulum (SR) sleeve in soft teal-blue flanking the central T-tubule (left & right terminal cisternae + tubules).
  const srColor = '#6ea8bc';
  const srLeft = tree([
    [[102, 74, 22], [102, 118, 24], [102, 162, 24], [102, 192, 20]],
    [[100, 92, 11], [68, 94, 10], [38, 92, 10], [18, 94, 10]],
    [[100, 136, 12], [72, 134, 10], [42, 138, 10], [18, 136, 10]],
    [[100, 178, 11], [66, 176, 10], [36, 180, 10], [18, 178, 10]],
    [[64, 94, 9], [66, 134, 9], [64, 176, 9]],
    [[34, 94, 8.5], [36, 136, 8.5], [34, 178, 8.5]],
  ], srColor, { layers: 7, shine: 0.48, shade: 0.28, edge: 1.0 }).all;

  const srRight = tree([
    [[158, 74, 22], [158, 118, 24], [158, 162, 24], [158, 192, 20]],
    [[160, 92, 11], [192, 94, 10], [222, 92, 10], [242, 94, 10]],
    [[160, 136, 12], [188, 134, 10], [218, 138, 10], [242, 136, 10]],
    [[160, 178, 11], [194, 176, 10], [224, 180, 10], [242, 178, 10]],
    [[196, 94, 9], [194, 134, 9], [196, 176, 9]],
    [[226, 94, 8.5], [224, 136, 8.5], [226, 178, 8.5]],
  ], srColor, { layers: 7, shine: 0.48, shade: 0.28, edge: 1.0 }).all;

  // Golden-amber sarcolemma along the top invaginating straight down the middle as the T-tubule!
  const sarcD = 'M14 28H246V46H141V194C141 200 119 200 119 194V46H14Z';
  const tGrad = s.linear([[0, '#fae4a8'], [0.32, '#ecc365'], [0.76, '#c89438'], [1, '#b37e2c']], [0, 0, 1, 0]);
  const tLumen = '<path d="M14 34H125V188C125 192 135 192 135 188V34H246" fill="none" stroke="#fff7df" stroke-width="4.2" stroke-linecap="round" opacity="0.62"/>';
  const tTubule = `<path d="${sarcD}" fill="${tGrad}" stroke="#8c6422" stroke-width="1.35" stroke-linejoin="round"/>${tLumen}`;

  // RyR1 / DHPR junctional coupling feet bridging the triad gaps between terminal cisternae and T-tubule.
  const feet = [88, 108, 128, 148, 168].flatMap((y) => [
    `<rect x="112" y="${y - 3}" width="8" height="6" rx="2" fill="#6a5aa8" stroke="#3e336e" stroke-width="0.7"/>`,
    `<rect x="140" y="${y - 3}" width="8" height="6" rx="2" fill="#6a5aa8" stroke="#3e336e" stroke-width="0.7"/>`,
  ]).join('');

  // Released Ca2+ spheres emerging from the terminal cisternae toward the myofibril.
  const ca = [[82, 114], [178, 114], [84, 156], [176, 156], [50, 116], [210, 154]].map(([x, y]) => s.ball(x, y, 4.4, 4.4, '#79cf86', { sw: 0.75, shine: 0.65 })).join('');

  return art(260, 212, s,
    `<clipPath id="soft-smt-fb"><path d="${fibrilD}"/></clipPath>`
    + myofibril + srLeft + srRight + feet + tTubule + ca);
}

/** 11. Neuromuscular junction (motor end plate): myelinated motor axon branching into synaptic terminals over pleated muscle junctional folds. */
export function neuromuscularJunction() {
  const s = studio('snmj');

  // Lower crimson striated muscle fibre with deeply pleated motor end plate junctional folds directly beneath the bouton.
  const muscleTop = 'M10 156C34 156 50 154 64 146C70 143 74 148 75 157C76 164 81 164 82 156C83 147 88 145 92 155C95 164 101 165 103 156C105 146 111 146 114 156C117 166 123 166 125 156C127 146 133 146 136 156C139 166 145 166 147 156C150 146 156 146 159 156C161 165 167 164 169 155C172 145 178 147 179 156C180 163 185 162 187 154C191 145 202 156 240 156';
  const muscleD = `${muscleTop}V224H10Z`;
  const mGrad = s.linear([[0, '#e58378'], [0.24, '#cf5850'], [0.78, '#a43740'], [1, '#8c2c38']], [0, 0, 0, 1]);
  let bands = '';
  for (let x = 20; x < 238; x += 18) {
    bands += `<rect x="${x}" y="142" width="8" height="86" fill="#77212c" opacity="0.34"/>`
      + `<path d="M${x + 12.5} 142V228" stroke="#fad6cc" stroke-width="1.2" opacity="0.3"/>`;
  }
  const subNuc = [[94, 186, -6], [126, 192, 2], [158, 186, 7]].map(([x, y, rot]) => s.ball(x, y, 12, 5.2, '#6a5aa8', { rot, sw: 0.9, shine: 0.45 })).join('');
  // Teal nicotinic ACh receptor caps along the crests of the junctional folds.
  const receptors = [70, 88, 108, 130, 152, 173].map((x) => `<rect x="${x - 3.5}" y="144" width="7" height="4.2" rx="1.8" fill="#55b29e" stroke="#2f6e62" stroke-width="0.65"/>`).join('');

  // Golden motor axon shaft + terminal arborization / club-shaped synaptic bouton.
  const axon = tree([
    [[112, 10, 16], [116, 48, 15], [122, 84, 16], [124, 108, 20]],
    [[122, 104, 18], [98, 114, 24], [82, 126, 26]],
    [[124, 106, 20], [126, 120, 28], [126, 128, 30]],
    [[126, 104, 18], [152, 114, 24], [168, 126, 26]],
  ], '#e8be5e', { layers: 8, shine: 0.55, shade: 0.24, edge: 1.2 }).all;

  // Elongated cylindrical pale sky-cream myelin sheath internode segments wrapping the upper motor axon (with Node of Ranvier).
  const myelinGrad = s.linear([[0, '#c8d9e8'], [0.28, '#f4f8fc'], [0.64, '#d8e5f0'], [1, '#9fb6ca']], [0, 0, 1, 0]);
  const myelin = [[113, 25, -7], [118, 63, -8]].map(([x, y, rot]) =>
    `<rect x="${x - 14}" y="${y - 16}" width="28" height="32" rx="11" transform="rotate(${rot} ${x} ${y})" fill="${myelinGrad}" stroke="#6c8398" stroke-width="1.2"/>`).join('');

  // Synaptic vesicles (ACh) and mitochondria clustered inside the presynaptic terminals.
  const vesicles = [[80, 124], [91, 129], [85, 117], [118, 126], [129, 130], [137, 123], [124, 118], [160, 125], [170, 128], [165, 117]]
    .map(([x, y]) => s.ball(x, y, 4.1, 4.1, '#66b8a2', { sw: 0.7, shine: 0.6 })).join('');
  const termMito = mito(s, 104, 113, 14, 6.4, -22) + mito(s, 148, 112, 14, 6.4, 24);
  // Tiny ACh molecules diffusing across the synaptic cleft.
  const ach = [[86, 140], [108, 141], [126, 142], [146, 141], [166, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.0" fill="#55b29e" stroke="#2f6e62" stroke-width="0.45"/>`).join('');

  return art(250, 232, s,
    `<clipPath id="soft-snmj-m"><path d="${muscleD}"/></clipPath>`
    + `<path d="${muscleD}" fill="${mGrad}"/>`
    + `<g clip-path="url(#soft-snmj-m)">${bands}${subNuc}</g>`
    + `<path d="${muscleD}" fill="none" stroke="${darker('#cf5850', 0.50)}" stroke-width="1.35" stroke-linejoin="round"/>`
    + receptors + axon + myelin + termMito + vesicles + ach);
}

/** 12. Cardiac muscle: branched striated cardiomyocytes joined by dark stepped intercalated discs with central oval nuclei. */
export function cardiacMuscle() {
  const s = studio('scm');
  const c = '#cf5a52';
  // Anastomosing branched cardiomyocyte network built seamlessly with soft.mjs tree().
  const branches = [
    [[14, 52, 34], [78, 52, 34], [148, 54, 34], [226, 50, 34]],
    [[14, 140, 34], [86, 138, 34], [164, 140, 34], [226, 138, 34]],
    [[74, 54, 24], [108, 96, 22], [142, 138, 24]],
    [[152, 54, 22], [186, 94, 22], [218, 136, 22]],
    [[16, 96, 20], [50, 114, 20], [82, 136, 22]],
  ];
  const network = tree(branches, c, { layers: 8, shine: 0.44, shade: 0.28, edge: 1.3, cap: false });
  // Draw crisp transverse sarcomere striations across the branched fibres using short strokes aligned to each branch.
  let striations = '';
  for (const b of branches) {
    const pts = spline(b, 8.5);
    for (let i = 1; i < pts.length - 1; i += 1) {
      const [x, y, w] = pts[i];
      const [ax, ay] = pts[i - 1]; const [bx, by] = pts[i + 1];
      const l = Math.hypot(bx - ax, by - ay) || 1;
      const nx = -(by - ay) / l; const ny = (bx - ax) / l;
      const r = w * 0.45;
      striations += `<path d="M${f1(x - nx * r)} ${f1(y - ny * r)}L${f1(x + nx * r)} ${f1(y + ny * r)}" stroke="#77212c" stroke-width="2.1" opacity="0.34"/>`;
    }
  }
  // Stepped dark intercalated discs (cell-cell junctions characteristic of cardiac muscle).
  const disc = (x, y, h, rot = 0) => `<path d="M0 ${-h}L2.5 ${-h * 0.55}L-2 ${-h * 0.15}L2.5 ${h * 0.3}L-1.5 ${h * 0.7}L0.5 ${h}" transform="translate(${x} ${y}) rotate(${rot})" fill="none" stroke="#5d1624" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M0 ${-h}L2.5 ${-h * 0.55}L-2 ${-h * 0.15}L2.5 ${h * 0.3}L-1.5 ${h * 0.7}L0.5 ${h}" transform="translate(${x} ${y}) rotate(${rot})" fill="none" stroke="#f6c7bc" stroke-width="0.9" opacity="0.45"/>`;
  const discs = disc(112, 53, 15.5, 2) + disc(196, 52, 15.5, -2) + disc(64, 139, 15.5, -1) + disc(176, 139, 15.5, 2) + disc(108, 96, 10.5, -48) + disc(186, 94, 10.5, -48);
  // Central oval purple nuclei (one per cardiomyocyte).
  const nuclei = [[52, 52, 0], [156, 53, 1], [122, 139, -1], [208, 138, 0], [48, 114, 28]].map(([x, y, rot]) =>
    s.ball(x, y, 11.5, 6.2, '#6a5aa8', { rot, sw: 0.9, shine: 0.5 })).join('');

  return art(240, 190, s, `${network.all}${striations}${discs}${nuclei}`);
}

/** 13. Smooth muscle: interlocking non-striated spindle-shaped (fusiform) cells with elongated central nuclei. */
export function smoothMuscle() {
  const s = studio('ssm');
  const cell = (cx, cy, len, halfH, color, rot = 0) => {
    const d = `M${-len} 0C${-len * 0.62} ${-halfH * 0.95} ${-len * 0.25} ${-halfH} 0 ${-halfH}C${len * 0.25} ${-halfH} ${len * 0.62} ${-halfH * 0.95} ${len} 0C${len * 0.62} ${halfH * 0.95} ${len * 0.25} ${halfH} 0 ${halfH}C${-len * 0.25} ${halfH} ${-len * 0.62} ${halfH * 0.95} ${-len} 0Z`;
    const fill = s.linear([[0, lighter(color, 0.42)], [0.35, color], [0.85, darker(color, 0.22)], [1, darker(color, 0.12)]], [0, 0, 0, 1]);
    const sheen = `<path d="M${-len * 0.58} ${-halfH * 0.35}Q0 ${-halfH * 0.72} ${len * 0.58} ${-halfH * 0.35}" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.32"/>`;
    const nuc = s.ball(0, 0.6, len * 0.27, halfH * 0.36, '#6a5aa8', { sw: 0.85, shine: 0.48 });
    return `<g transform="translate(${cx} ${cy}) rotate(${rot})"><path d="${d}" fill="${fill}" stroke="${darker(color, 0.48)}" stroke-width="1.25" stroke-linejoin="round"/>${sheen}${nuc}</g>`;
  };
  const palette = ['#de7f75', '#d67067', '#e58f84'];
  // Tightly staggered sheet of fusiform smooth muscle cells, back rows first.
  const rows = [
    [66, 38, 62, 13.5, 0, -2], [174, 42, 62, 13.5, 2, 1],
    [120, 62, 74, 15.5, 1, 0],
    [54, 86, 60, 14.5, 2, -1], [186, 86, 60, 14.5, 0, 2],
    [120, 108, 76, 16, 0, -1],
    [62, 132, 64, 14.5, 1, 1], [178, 132, 64, 14.5, 2, -2],
    [120, 154, 72, 14, 1, 0],
  ];
  return art(240, 192, s, rows.map(([x, y, l, h, ci, r]) => cell(x, y, l, h, palette[ci], r)).join(''));
}

export const SOFT_MUSCLE = {
  muscle: skeletalMuscle,
  'muscle-biceps': muscleBiceps,
  'muscle-pennate': musclePennate,
  'muscle-bone-attachment': muscleBoneAttachment,
  'muscle-atrophy': muscleAtrophy,
  'muscle-cross-section': muscleCrossSection,
  'muscle-cross-section-fat': muscleCrossSectionFat,
  myofiber,
  'satellite-cell': satelliteCell,
  'myofiber-triad': myofiberTriad,
  'neuromuscular-junction': neuromuscularJunction,
  'cardiac-muscle': cardiacMuscle,
  'smooth-muscle': smoothMuscle,
};
