/**
 * kit/icons/core.mjs
 * Shared pens for the icon set. Every icon is drawn in a 120 x 120 box with one light direction (upper left), soft shading,
 * thin outlines in a darker shade of the fill, and literal colours, so it can be pasted into PowerPoint or Illustrator as is.
 * Shaded fills are gradients collected in c.defs(), which finish() puts in front of the drawing.
 */
import { tint } from '../proteins.mjs';
import { lighter, darker } from './soft.mjs';

export const ICON_THEMES = {
  light: {
    ink: '#1f2428', line: '#44515d', text: '#1f2428', page: '#ffffff', paper: '#ffffff', glass: '#d9e9f2', steel: '#bcc6cf', shadow: '#7a8691',
    blue: '#3f76ad', sky: '#8fbbe0', teal: '#3f8f87', green: '#5f9e5a', purple: '#7d77b5', plum: '#8a5a94', red: '#c4483c', rose: '#dd8a86', orange: '#e0862f', gold: '#e3b341', tan: '#dcb894', skin: '#e2b391', brown: '#94643f', slate: '#6b8096', pink: '#bf3f86', cream: '#f6ead2', head: '#d5d9e0', tail: '#8a939e', water: '#7fb6dd', urine: '#ecc94f', blood: '#b03a3a',
  },
  dark: {
    ink: '#0c1115', line: '#c8d2dc', text: '#eef2f6', page: '#171c22', paper: '#eef1f4', glass: '#9fb9c9', steel: '#b3bec8', shadow: '#5d6974',
    blue: '#5590cb', sky: '#9cc6ea', teal: '#55aaa1', green: '#78b672', purple: '#9590cc', plum: '#a877b3', red: '#dc6155', rose: '#e59c98', orange: '#ec9a48', gold: '#ebc05a', tan: '#e2c3a2', skin: '#e2b391', brown: '#b07f58', slate: '#8296ab', pink: '#dd62a4', cream: '#f3e6cb', head: '#9aa5b1', tail: '#74808c', water: '#8cc2e8', urine: '#efd066', blood: '#c94f4c',
  },
};

const n = (v) => Number(Number(v).toFixed(2));
export const OUTLINE = 2;

/** The set of pens handed to every icon's draw function. */
export function pens(themeName = 'light') {
  const T = ICON_THEMES[themeName];
  const color = (v) => T[v] ?? v;
  const attrs = (o = {}) => `${o.o != null ? ` opacity="${o.o}"` : ''}${o.tf ? ` transform="${o.tf}"` : ''}`;
  const isHex = (f) => /^#[0-9a-f]{6}$/i.test(f);
  const defs = new Map();
  const lum = (f) => [1, 3, 5].reduce((t, i, k) => t + parseInt(f.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) / 255;
  /** Gradient for one colour: kind 'dome' for rounded shapes, 'slab' for flat-faced ones. */
  const shade = (f, kind) => {
    if (!isHex(f)) return f;
    const id = `soft-${kind}-${f.slice(1).toLowerCase()}`; const l = lum(f); const up = 0.14 + 0.36 * l; const down = l > 0.9 ? 0.13 : 0.24;
    if (!defs.has(id)) {
      const stops = `<stop offset="0" stop-color="${lighter(f, up)}"/><stop offset="0.48" stop-color="${f}"/><stop offset="1" stop-color="${darker(f, down)}"/>`;
      defs.set(id, kind === 'dome' ? `<radialGradient id="${id}" cx="0.36" cy="0.28" r="0.85">${stops}</radialGradient>` : `<linearGradient id="${id}" x1="0" y1="0" x2="0.25" y2="1">${stops}</linearGradient>`);
    }
    return `url(#${id})`;
  };
  const stroke = (o, f) => (o.sw === 0 ? '' : ` stroke="${o.s && o.s !== 'ink' ? color(o.s) : isHex(f) ? darker(f, 0.52) : color('ink')}" stroke-width="${n((o.sw ?? OUTLINE) * 0.62)}" stroke-linejoin="round" stroke-linecap="round"`);
  const paint = (fill, o, kind) => { const f = color(fill); return `fill="${o.sw === 0 || o.flat ? f : shade(f, kind)}"${stroke(o, f)}`; };
  const c = {
    T, theme: themeName,
    lt: (v, k = 0.35) => tint(color(v), k),
    dk: (v, k = 0.25) => tint(color(v), -k),
    /** Outlined shape */
    p: (d, fill, o = {}) => `<path d="${d}" ${paint(fill, o, 'dome')}${attrs(o)}/>`,
    e: (x, y, rx, ry, fill, o = {}) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" ${paint(fill, o, 'dome')}${attrs(o)}/>`,
    r: (x, y, w, h, rad, fill, o = {}) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rad)}" ${paint(fill, o, 'slab')}${attrs(o)}/>`,
    /** Open line */
    l: (d, s = 'line', w = OUTLINE, o = {}) => `<path d="${d}" fill="none" stroke="${color(s)}" stroke-width="${s === 'line' && w >= 2 ? n(w * 0.82) : w}" stroke-linecap="${o.cap ?? 'round'}" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${attrs(o)}/>`,
    /** Flat fill with no outline */
    f: (d, fill, o = {}) => `<path d="${d}" fill="${color(fill)}"${attrs(o)}/>`,
    hi: (d, o = 0.22) => `<path d="${d}" fill="#ffffff" opacity="${o}"/>`,
    sh: (d, o = 0.07) => `<path d="${d}" fill="#0b1a2a" opacity="${o}"/>`,
    t: (x, y, s, size = 12, fill = 'text', o = {}) => `<text x="${n(x)}" y="${n(y)}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${o.w ?? 700}" text-anchor="${o.a ?? 'middle'}" fill="${color(fill)}">${s}</text>`,
    g: (tf, body) => `<g transform="${tf}">${body}</g>`,
  };
  c.sup = (base, mark, size) => `${base}<tspan font-size="${n(size * 0.72)}" dy="${n(-size * 0.34)}">${mark}</tspan>`;
  /** Straight or curved arrow; the head follows the last segment. */
  c.arrow = (pts, s = 'line', w = 4, head = 9) => {
    const [a, b] = pts.length > 2 ? [pts[pts.length - 2], pts[pts.length - 1]] : pts;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const ux = (b[0] - a[0]) / len; const uy = (b[1] - a[1]) / len;
    const bx = b[0] - ux * head; const by = b[1] - uy * head;
    const start = pts[0];
    const body = pts.length === 4 ? `M${start[0]} ${start[1]}C${pts[1][0]} ${pts[1][1]} ${pts[2][0]} ${pts[2][1]} ${n(bx + ux)} ${n(by + uy)}` : pts.length === 3 ? `M${start[0]} ${start[1]}Q${pts[1][0]} ${pts[1][1]} ${n(bx + ux)} ${n(by + uy)}` : `M${start[0]} ${start[1]}L${n(bx + ux)} ${n(by + uy)}`;
    const hw = head * 0.6;
    return c.l(body, s, w, { cap: 'butt' }) + `<path d="M${n(b[0])} ${n(b[1])}L${n(bx - uy * hw)} ${n(by + ux * hw)}L${n(bx + uy * hw)} ${n(by - ux * hw)}Z" fill="${color(s)}"/>`;
  };
  /** Shaded sphere with an optional label, used for ions and atoms. */
  c.ball = (x, y, r, fill, label = '', size = r * 1.05, labelFill = '#ffffff') => c.e(x, y, r, r, fill, { sw: r < 9 ? 1.3 : OUTLINE })
    + c.hi(`M${n(x - r * 0.62)} ${n(y - r * 0.2)}A${n(r * 0.68)} ${n(r * 0.68)} 0 0 1 ${n(x - r * 0.05)} ${n(y - r * 0.68)}A${n(r * 0.9)} ${n(r * 0.9)} 0 0 0 ${n(x - r * 0.62)} ${n(y - r * 0.2)}Z`, 0.3)
    + (label ? c.t(x, y + size * 0.36, label, n(size), labelFill) : '');
  /** Upright cylinder */
  c.cyl = (x, y, w, h, fill, o = {}) => {
    const ry = o.ry ?? w * 0.16;
    return c.p(`M${x} ${y}V${n(y + h)}A${w / 2} ${n(ry)} 0 0 0 ${x + w} ${n(y + h)}V${y}Z`, fill, o) + c.sh(`M${n(x + w * 0.72)} ${y}V${n(y + h + ry * 0.8)}Q${n(x + w * 0.95)} ${n(y + h + ry * 0.5)} ${x + w} ${n(y + h)}V${y}Z`) + c.e(x + w / 2, y, w / 2, ry, o.top ?? c.lt(fill, 0.35), o);
  };
  /** Glass vessel: see-through, outlined so it also reads on a dark page. */
  c.glass = (d, o = {}) => `<path d="${d}" fill="${T.glass}" fill-opacity="${o.o ?? 0.4}" stroke="${themeName === 'dark' ? '#b9cbd8' : '#6d8699'}" stroke-width="${n((o.sw ?? OUTLINE) * 0.75)}" stroke-linejoin="round" stroke-linecap="round"/>`;
  /** Two-leaflet membrane across the icon with gaps left for proteins. */
  c.membrane = (y, gaps = [], o = {}) => {
    const x0 = o.x0 ?? 4; const x1 = o.x1 ?? 116; const half = o.half ?? 13; const pitch = 8; let out = '';
    const count = Math.round((x1 - x0) / pitch);
    for (let i = 0; i < count; i++) {
      const x = x0 + (i + 0.5) * ((x1 - x0) / count);
      if (gaps.some(([a, b]) => x > a - 3 && x < b + 3)) continue;
      for (const s of [-1, 1]) out += c.l(`M${n(x - 1.6)} ${n(y + s * (half - 3))}Q${n(x - 2.6)} ${n(y + s * half * 0.45)} ${n(x - 1.5)} ${n(y + s * 1.4)}M${n(x + 1.6)} ${n(y + s * (half - 3))}Q${n(x + 0.8)} ${n(y + s * half * 0.45)} ${n(x + 1.7)} ${n(y + s * 1.4)}`, 'tail', 1) + c.e(x, y + s * half, 3.4, 3.4, o.fill ?? 'head', { sw: 1 });
    }
    return out;
  };
  c.defs = () => (defs.size ? `<defs>${[...defs.values()].join('')}</defs>` : '');
  /** Complete one drawing: gradients first, and the dark underlay of an outlined line takes the colour of the line on top. */
  c.finish = (body) => c.defs() + body.replace(/(<path d="([^"]+)" fill="none" stroke=")(#[0-9a-f]{6})(" stroke-width=")([\d.]+)("[^>]*\/><path d="\2" fill="none" stroke=")(#[0-9a-f]{6})(" stroke-width=")([\d.]+)/gi, (all, a, d, under, b, w1, e, over, g, w2) => (under === T.ink && +w1 > +w2 ? `${a}${darker(over, 0.52)}${b}${n(+w2 + (+w1 - w2) * 0.62)}${e}${over}${g}${w2}` : all)).replace(/stroke="(#[0-9a-f]{6})" stroke-width="([\d.]+)"/gi, (all, k, w) => (k === T.ink && +w >= 5 ? `stroke="#5f5660" stroke-width="${n(w - 0.8)}"` : all));
  return c;
}

/** Wrap an icon body as a standalone SVG file. */
export function standalone(body, { title = '', size = 480, box = [0, 0, 120, 120] } = {}) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="${Math.round(size * box[2] / box[3])}" height="${size}" role="img"><title>${esc(title)}</title>${body}</svg>\n`;
}
