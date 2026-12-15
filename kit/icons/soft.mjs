/**
 * kit/icons/soft.mjs
 * Softly shaded pens for original icons: round tubes and domed shapes lit from the upper left, with a thin outline in a
 * darker shade of the same colour instead of black. Plain paths and gradients only, so the result stays editable and
 * opens in PowerPoint and Illustrator (no filters, masks or embedded pictures).
 */
const n = (v) => Number(v.toFixed(2));
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
/** Mix two colours; t = 0 gives a, t = 1 gives b. */
export const mix = (a, b, t) => { const [p, q] = [hex(a), hex(b)]; return `#${p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`; };
export const lighter = (c, t = 0.4) => mix(c, '#ffffff', t);
/** Shadows lean toward blue-violet, which looks softer than mixing in black. */
export const darker = (c, t = 0.3) => mix(c, '#2a1f3d', t);
const LIGHT = [-0.55, -0.83];

/** Smooth curve through points [x, y] or [x, y, width], sampled evenly. */
export function spline(pts, step = 1.8, closed = false) {
  const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  const out = [];
  for (let i = 1; i < P.length - 2; i += 1) {
    const [a, b, c, d] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const m = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let k = 0; k < m; k += 1) {
      const t = k / m;
      out.push(b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
    }
  }
  if (!closed) out.push(P[P.length - 2].slice());
  return out;
}
const line = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${Number(x.toFixed(1))} ${Number(y.toFixed(1))}`).join('');
export const smooth = (pts) => `${line(spline(pts, 2.5, true))}Z`;

/**
 * A round tube along a smooth curve. It is painted in short pieces from start to end, so a loop passes over itself properly.
 * A third value on a point sets the width there, which gives tapering processes.
 */
export function tube(pts, width, color, { layers = Math.max(5, Math.min(18, Math.round(width * 0.62))), cap = true, shine = 0.62, shade = 0.34, edge = 1.1, piece = 6 } = {}) {
  const c = spline(pts.map((p) => [p[0], p[1], p[2] ?? width]));
  const normal = c.map((p, i) => { const a = c[Math.max(0, i - 1)]; const b = c[Math.min(c.length - 1, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  const ribbon = (from, to, half, shift) => {
    const L = []; const R = [];
    for (let i = from; i <= to; i += 1) {
      const [x, y, w] = c[i]; const [nx, ny] = normal[i]; const r = w / 2; const lit = (nx * LIGHT[0] + ny * LIGHT[1]) * shift * r; const h = typeof half === 'function' ? half(r) : half * r;
      L.push([x + nx * (lit + h), y + ny * (lit + h)]); R.push([x + nx * (lit - h), y + ny * (lit - h)]);
    }
    return `${line([...L, ...R.reverse()])}Z`;
  };
  const tones = Array.from({ length: layers }, (_, k) => { const t = k / (layers - 1); return t < 0.45 ? mix(darker(color, shade), color, t / 0.45) : mix(color, lighter(color, shine), (t - 0.45) / 0.55); });
  const rim = darker(color, 0.55);
  let out = '';
  const ball = (i) => { const [x, y, w] = c[i]; return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(w / 2 + edge)}" fill="${rim}"/>`; };
  if (cap) out += ball(0) + ball(c.length - 1);
  const disc = (i) => tones.map((tone, k) => { const t = k / layers; const [x, y, w] = c[i]; const r = w / 2; return `<circle cx="${n(x + LIGHT[0] * t * r * 0.55)}" cy="${n(y + LIGHT[1] * t * r * 0.55)}" r="${n(r * (1 - t))}" fill="${tone}"/>`; }).join('');
  if (cap) out += disc(0) + disc(c.length - 1);
  for (let s = 0; s < c.length - 1; s += piece) {
    const to = Math.min(c.length - 1, s + piece);
    out += `<path d="${ribbon(s, to, (r) => r + edge, 0)}" fill="${rim}"/>`;
    // each lighter tone starts further back, on top of the same tone of the previous piece, so no join shows (PowerPoint draws it otherwise)
    tones.forEach((tone, k) => { const t = k / layers; out += `<path d="${ribbon(Math.max(0, s - 1 - k), to, 1 - t, t * 0.6)}" fill="${tone}"/>`; });
  }
  return out;
}

/** Gradient store: soft shapes share one <defs> block. */
export function studio(prefix) {
  const defs = []; let k = 0;
  const radial = (stops, { cx = 0.36, cy = 0.28, r = 0.85 } = {}) => { const id = `soft-${prefix}-${k += 1}`; defs.push(`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`); return `url(#${id})`; };
  const linear = (stops, [x1, y1, x2, y2] = [0, 0, 0, 1]) => { const id = `soft-${prefix}-${k += 1}`; defs.push(`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`); return `url(#${id})`; };
  const dome = (color, o = {}) => radial([[0, lighter(color, o.shine ?? 0.6)], [0.45, color], [1, darker(color, o.shade ?? 0.32)]], o);
  return {
    radial, linear, dome,
    shape: (d, color, o = {}) => `<path d="${d}" fill="${dome(color, o)}" stroke="${darker(color, 0.5)}" stroke-width="${o.sw ?? 1.2}" stroke-linejoin="round"${o.tf ? ` transform="${o.tf}"` : ''}/>`,
    ball: (x, y, rx, ry, color, o = {}) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${dome(color, o)}" stroke="${darker(color, 0.5)}" stroke-width="${o.sw ?? 1.1}"${o.rot ? ` transform="rotate(${o.rot} ${n(x)} ${n(y)})"` : ''}/>`,
    defs: () => `<defs>${defs.join('')}</defs>`,
  };
}

/** What every builder returns: its own drawing box and the finished markup. */
export const art = (w, h, s, body) => ({ w, h, inner: s.defs() + body });
/** Fit a drawing into the 120 x 120 box used by the icon registry. */
export const fit = ({ w, h, inner }, box = 120) => { const k = box / Math.max(w, h); return `<g transform="translate(${n((box - w * k) / 2)} ${n((box - h * k) / 2)}) scale(${Number(k.toFixed(5))})">${inner}</g>`; };
/** Curved or straight arrow with a solid head. */
export function arrow(pts, color, w = 4, head = 11) {
  const c = spline(pts, 2); const [ex, ey] = c[c.length - 1]; let i = c.length - 1;
  while (i > 0 && Math.hypot(c[i][0] - ex, c[i][1] - ey) < head * 0.8) i -= 1;
  const l = Math.hypot(ex - c[i][0], ey - c[i][1]) || 1; const u = [(ex - c[i][0]) / l, (ey - c[i][1]) / l]; const b = [ex - u[0] * head, ey - u[1] * head]; const h = head * 0.62;
  return `<path d="${line([...c.slice(0, i), [b[0] + u[0], b[1] + u[1]]])}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/><path d="M${n(ex)} ${n(ey)}L${n(b[0] - u[1] * h)} ${n(b[1] + u[0] * h)}L${n(b[0] + u[1] * h)} ${n(b[1] - u[0] * h)}Z" fill="${color}"/>`;
}
/** Several strands wound round one axis, sorted so each passes in front of and behind the others. amp(t) and turn can vary along the length. */
export function helix(from, to, colors, width, { turns = 3, amp = width * 0.75, bend = () => 0, drift = null, parts = 14 } = {}) {
  const dx = to[0] - from[0]; const dy = to[1] - from[1]; const l = Math.hypot(dx, dy); const u = [dx / l, dy / l]; const v = [-u[1], u[0]];
  const bits = []; const N = turns * parts;
  colors.forEach((color, k) => {
    const at = (t) => { const a = t * turns * 2 * Math.PI + (k * 2 * Math.PI) / colors.length; const A = typeof amp === 'function' ? amp(t, k) : amp; const o = Math.sin(a) * A + bend(t) + (drift ? drift(t, k) : 0); return [from[0] + dx * t + v[0] * o, from[1] + dy * t + v[1] * o, Math.cos(a)]; };
    for (let i = 0; i < N; i += 1) { const ts = [i - 0.25, i + 0.33, i + 0.67, i + 1.25].map((q) => Math.max(0, Math.min(1, q / N))); bits.push({ z: at((i + 0.5) / N)[2], d: tube(ts.map((t) => at(t).slice(0, 2)), width, color, { cap: i === 0 || i === N - 1, edge: 0.9, piece: 50, layers: 5 }) }); }
  });
  return bits.sort((a, b) => a.z - b.z).map((b) => b.d).join('');
}

/**
 * Branches that run into each other without seams: every branch is painted one tone at a time, darkest first.
 * Each branch is a list of [x, y, width]. Returns { rim, body } so a cell body can be joined in between, and all.
 */
export function tree(branches, color, { layers = 9, shine = 0.5, shade = 0.3, edge = 1.1, cap = true } = {}) {
  const B = branches.map((pts) => { const c = spline(pts, 2.2); return c.map((p, i) => { const a = c[Math.max(0, i - 1)]; const b = c[Math.min(c.length - 1, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [...p, -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }); });
  const pass = (k, grow, shift) => B.map((c) => {
    const L = []; const R = [];
    for (const [x, y, w, nx, ny] of c) { const r = w / 2; const lit = (nx * LIGHT[0] + ny * LIGHT[1]) * shift * r; const h = r * k + grow; L.push([x + nx * (lit + h), y + ny * (lit + h)]); R.push([x + nx * (lit - h), y + ny * (lit - h)]); }
    const dot = ([x, y, w]) => { const r = w / 2; const q = r * k + grow; const u = x + LIGHT[0] * shift * r * 0.7; const v = y + LIGHT[1] * shift * r * 0.7; return `M${n(u - q)} ${n(v)}a${n(q)} ${n(q)} 0 1 0 ${n(2 * q)} 0a${n(q)} ${n(q)} 0 1 0 ${n(-2 * q)} 0Z`; };
    return `<path d="${line([...L, ...R.reverse()])}Z"/>${cap ? `<path d="${dot(c[0])}${dot(c[c.length - 1])}"/>` : ''}`;
  }).join('');
  const rim = `<g fill="${darker(color, 0.55)}">${pass(1, edge, 0)}</g>`;
  const body = Array.from({ length: layers }, (_, k) => { const t = k / (layers - 1); const tone = t < 0.45 ? mix(darker(color, shade), color, t / 0.45) : mix(color, lighter(color, shine), (t - 0.45) / 0.55); return `<g fill="${tone}">${pass(1 - k / layers, 0, (k / layers) * 0.6)}</g>`; }).join('');
  return { rim, body, all: rim + body };
}

/**
 * A soft-edged form from one closed outline: the colour deepens toward the lower right edge and lightens toward the upper left.
 * extra is drawn inside the outline (fur patches, muscle shading). Uses a clip path, so each id must be unique in a drawing.
 */
export function form(id, d, color, { depth = 9, shade = 1, light = 1, sw = 1.3, extra = '', outline = darker(color, 0.5) } = {}) {
  const dark = darker(color, 0.5); const clip = `soft-form-${id}`;
  const rings = (tone, k, dx, dy) => [1, 0.74, 0.5, 0.28].map((t) => `<path d="${d}" transform="translate(${n(dx * depth * t)} ${n(dy * depth * t)})" fill="none" stroke="${tone}" stroke-width="${n(depth * 1.5 * t)}" stroke-opacity="${n(k)}"/>`).join('');
  return `<clipPath id="${clip}"><path d="${d}"/></clipPath><path d="${d}" fill="${color}"/><g clip-path="url(#${clip})">${rings('#ffffff', 0.085 * light, 0.7, 0.45)}${rings(dark, 0.1 * shade, -0.62, -0.36)}${extra}</g><path d="${d}" fill="none" stroke="${outline}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
