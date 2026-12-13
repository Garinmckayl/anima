#!/usr/bin/env node
// scripts/fetch-protein.mjs
// Turn a Protein Data Bank entry into a drawing. The result joins the kit (kit/pdb-shapes.mjs) at one shared scale, so proteins compare by size.
//
// Usage:
//   node scripts/fetch-protein.mjs 4HHB --as hemoglobin       # Download, draw, and add to the kit
//   node scripts/fetch-protein.mjs 4HHB --preview             # Compare six views first (--no-open: don't open the page)
//   node scripts/fetch-protein.mjs 4HHB --as hemoglobin --view 3
//   node scripts/fetch-protein.mjs --search "aquaporin 2"     # Find an ID by name
//   node scripts/fetch-protein.mjs --list                     # What has been added
//   node scripts/fetch-protein.mjs --remove hemoglobin
//
// Options:
//   --turn 30 --tilt 10 --roll 90    Fine-tune the view, in degrees
//   --chains A,B                     Draw only these chains
//   --color-by chain|entity          Separate every chain, or join all copies of the same protein
//   --color "#5b7896"                One base colour instead of one per protein
//   --detail 1.5                     Above 1 keeps finer shape, below 1 is smoother (0.3 to 3)
//   --assembly 2                     Another biological assembly; 0 is the file as deposited
//   --no-membrane                    Ignore the membrane position
//
// Only the entry ID or your search words are sent, to rcsb.org and to the OPM membrane database.

import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readId, details, searchPdb, structure } from './pdb-lib/source.mjs';
import { views, turned, trace } from './pdb-lib/trace.mjs';
import { PDB_SHAPES } from '../kit/pdb-shapes.mjs';
import { proteinShape, proteinSvg, tint } from '../kit/proteins.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const args = process.argv.slice(2);
const FLAGS = new Set(['--preview', '--list', '--no-membrane', '--no-open', '--help']);
const VALUES = new Set(['--as', '--view', '--turn', '--tilt', '--roll', '--chains', '--color-by', '--color', '--detail', '--assembly', '--search', '--remove', '--title']);
const SHAPES = path.join(ROOT, 'kit', 'pdb-shapes.mjs'); const OUT = path.join(ROOT, 'exports', 'proteins');
const stop = (message) => { console.error(message); process.exit(1); };
const opt = {}; const free = [];
for (let i = 0; i < args.length; i++) {
  if (FLAGS.has(args[i])) opt[args[i].slice(2)] = true;
  else if (VALUES.has(args[i])) { if (args[i + 1] === undefined) stop(`${args[i]} needs a value.`); opt[args[i].slice(2)] = args[++i]; } else if (args[i].startsWith('--')) stop(`Unknown option ${args[i]}. Run with --help to see them all.`);
  else free.push(args[i]);
}
const number = (key, lo, hi) => { if (opt[key] === undefined) return undefined; const v = Number(opt[key]); if (!Number.isFinite(v) || v < lo || v > hi) stop(`--${key} must be a number from ${lo} to ${hi}.`); return v; };

const HEAD = fs.readFileSync(SHAPES, 'utf8').split('export const')[0];
function save(shapes) {
  const body = Object.keys(shapes).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(shapes[k])},\n`).join('');
  fs.writeFileSync(`${SHAPES}.tmp`, `${HEAD}export const PDB_SHAPES = {\n${body}};\n`); fs.renameSync(`${SHAPES}.tmp`, SHAPES);
}
const method = (m) => m.replace('x-ray diffraction', 'X-ray crystallography').replace('electron microscopy', 'cryo-EM').replace('solution nmr', 'NMR').replace('solid-state nmr', 'solid-state NMR');
const describe = (d) => [(d.species.length > 2 ? `${d.species.slice(0, 2).join(', ')} and others` : d.species.join(' and ')) || 'species not listed', method(d.method), d.resolution ? `${d.resolution} Å` : ''].filter(Boolean).join(', ');
const clean = (t) => (t === t.toUpperCase() ? t[0] + t.slice(1).toLowerCase() : t);

const HUES = ['#5b7896', '#8a6a9e', '#4f8f8b', '#c08a4e', '#b0655c', '#6c74a8', '#7c9460', '#a3728f', '#4d86ad', '#8f7d5c'];
const STEPS = [0, 0.26, -0.18, 0.4, 0.13, -0.28];
/** One part per chain (or per protein), each with a colour and a name. */
function grouping(s, info) {
  const by = opt['color-by'] ?? (new Set(s.chain).size > 60 ? 'entity' : 'chain');
  if (!['chain', 'entity'].includes(by)) stop('--color-by must be chain or entity.');
  const keyOf = (i) => (by === 'chain' ? s.chain[i] : `entity${s.entity[i]}`); const index = new Map(); const ent = []; const group = new Int32Array(s.chain.length);
  for (let i = 0; i < group.length; i++) { const k = keyOf(i); if (!index.has(k)) { index.set(k, index.size); ent.push(s.entity[i]); } group[i] = index.get(k); }
  const order = [...new Set(ent)].sort((a, b) => a - b); const used = new Map(); const parts = [];
  for (const [key, i] of index) {
    const e = order.indexOf(ent[i]); const nth = used.get(e) ?? 0; used.set(e, nth + 1); const base = opt.color ?? HUES[e % HUES.length];
    const step = opt.color ? STEPS[(nth + e) % STEPS.length] : STEPS[nth % STEPS.length] + (e >= HUES.length ? 0.12 : 0);
    parts.push({ key, fill: tint(base, Math.min(0.6, step)), name: info.entities.find((x) => x.id === ent[i])?.name ?? 'Unnamed chain' });
  }
  return { group, parts };
}

function build(s, info, id, choice, g) {
  const basis = turned(choice.basis, { turn: number('turn', -360, 360), tilt: number('tilt', -360, 360), roll: number('roll', -360, 360) });
  const t = trace(s, g.group, g.parts.length, basis, choice.origin, { detail: number('detail', 0.3, 3) ?? 1 });
  if (!t.outline) stop(`${id} is too small or too thin to draw as a surface. Try --detail 2.`);
  const seen = g.parts.map((p, i) => [p, t.parts[i]]).filter(([, d]) => d);
  return { pdb: id, title: opt.title ?? clean(info.title), source: describe(info), ...(info.doi ? { doi: info.doi } : {}), ...(s.half ? { membrane: s.half } : {}), belt: t.belt, box: t.box, names: Object.fromEntries(seen.map(([p]) => [p.key, p.name])), fill: Object.fromEntries(seen.map(([p]) => [p.key, p.fill])), parts: Object.fromEntries(seen.map(([p, d]) => [p.key, d])), outline: t.outline, relief: t.relief, shade: t.shade };
}

async function main() {
  if (opt.help || (!args.length)) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(2).filter((l, i, a) => a.slice(0, i + 1).every((q) => q.startsWith('//'))).map((l) => l.slice(3)).join('\n')); return; }
  if (opt.list) { const all = Object.entries(PDB_SHAPES); console.log(all.length ? all.map(([k, v]) => `  ${k.padEnd(24)} ${v.pdb}  ${v.title}\n${' '.repeat(27)}${v.source}`).join('\n') : 'No proteins added yet.'); return; }
  if (opt.remove) { if (!PDB_SHAPES[opt.remove]) stop(`There is no added protein called "${opt.remove}". Run with --list to see them.`); const { [opt.remove]: gone, ...rest } = PDB_SHAPES; save(rest); for (const t of ['light', 'dark']) fs.rmSync(path.join(OUT, `${opt.remove}-${t}.svg`), { force: true }); console.log(`Removed ${opt.remove} (${gone.pdb}).`); return; }
  if (opt.search) {
    const hits = await searchPdb(opt.search); if (!hits.length) { console.log(`Nothing found for "${opt.search}".`); return; }
    console.log(hits.map((h) => `  ${h.id}  ${clean(h.title ?? '')}\n        ${describe(h)}`).join('\n')); console.log(`\nNext: node scripts/fetch-protein.mjs ${hits[0].id} --preview`); return;
  }
  const id = readId(free[0]); if (!id) stop(`"${free[0] ?? ''}" is not a PDB ID. They have four characters, such as 4HHB. To look one up: --search "hemoglobin"`);
  if (opt.color && !/^#[0-9a-f]{6}$/i.test(opt.color)) stop('--color must look like #5b7896.');
  const name = opt.as ?? id.toLowerCase(); if (!/^[a-z0-9][a-z0-9-]{0,48}$/.test(name)) stop('Names use lowercase letters, numbers and hyphens, such as --as hemoglobin.');
  if (!opt.preview) {
    if (PDB_SHAPES[name] && PDB_SHAPES[name].pdb !== id) stop(`"${name}" already holds ${PDB_SHAPES[name].pdb}. Choose another name, or run --remove ${name} first.`);
  }
  const info = await details(id); if (!info) stop(`The Protein Data Bank has no entry ${id}. To look one up: --search "name"`);
  console.log(`${id}: ${clean(info.title)}\n  ${describe(info)}`);
  let s = await structure(id, info, { assembly: number('assembly', 0, 500) ?? null, membrane: !opt['no-membrane'] });
  if (opt.chains) {
    const want = opt.chains.split(','); const have = [...new Set(s.chain)]; const miss = want.filter((c) => !have.includes(c)); if (miss.length) stop(`No chain ${miss.join(', ')} in this structure. It has: ${have.join(', ')}`);
    const keep = s.chain.map((c) => want.includes(c)); s = { ...s, xyz: s.xyz.filter((_, i) => keep[Math.floor(i / 3)]), chain: s.chain.filter((_, i) => keep[i]), entity: s.entity.filter((_, i) => keep[i]) };
  }
  if (!s.chain.length) stop(`${id} has no protein or nucleic acid atoms to draw.`);
  console.log(`  ${s.chain.length.toLocaleString('en')} atoms in ${new Set(s.chain).size} chain(s), from ${s.half ? 'OPM, which places it in the membrane' : `the PDB ${s.from}`}`);
  const { origin, list } = views(s); const g = grouping(s, info); fs.mkdirSync(OUT, { recursive: true });

  if (opt.preview) {
    const shots = list.map((v) => { const shape = build(s, info, id, { ...v, origin }, g); return { label: v.label, shape }; }); const size = Math.max(...shots.map(({ shape: { box: b } }) => Math.max(b[2] - b[0], b[3] - b[1]))) * 1.06;
    const cards = shots.map(({ label, shape }, i) => { const [a, t, b, d] = shape.box; return `<figure><svg viewBox="${(a + b - size) / 2} ${(t + d - size) / 2} ${size} ${size}">${shape.membrane ? `<rect x="-9999" y="${-shape.membrane}" width="19998" height="${2 * shape.membrane}" fill="#e3bd86" opacity="0.35"/>` : ''}${proteinShape({ name: 'preview', id: `v${i}`, shape, line: size / 260 }).svg}</svg><figcaption><b>${i + 1}</b> ${label}${i ? '' : ' (default)'}</figcaption></figure>`; }).join('');
    const page = path.join(OUT, `${id.toLowerCase()}-preview.html`); const safe = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    fs.writeFileSync(page, `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${id} views</title><style>body{font:16px/1.5 Arial,sans-serif;margin:24px;color:#1f2933;background:#fff}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}figure{margin:0;border:1px solid #dfe4e9;border-radius:8px;padding:12px;text-align:center}svg{width:100%;aspect-ratio:1}code{background:#f1f4f6;padding:2px 6px;border-radius:4px}</style><h1>${id}</h1><p>${safe(clean(info.title))}<br>${safe(describe(info))}</p><p>Choose a number, then run <code>node scripts/fetch-protein.mjs ${id} --as your-name --view N</code></p><main>${cards}</main></html>`);
    console.log(`Preview: ${path.relative(ROOT, page).replace(/\\/g, '/')}`);
    if (!opt['no-open']) { const [cmd, a] = process.platform === 'win32' ? ['explorer.exe', [page]] : [process.platform === 'darwin' ? 'open' : 'xdg-open', [page]]; spawn(cmd, a, { detached: true, stdio: 'ignore' }).on('error', () => {}).unref(); }
    return;
  }
  const n = number('view', 1, list.length) ?? 1; if (!Number.isInteger(n)) stop(`--view must be a whole number from 1 to ${list.length}.`);
  const shape = build(s, info, id, { ...list[n - 1], origin }, g); save({ ...PDB_SHAPES, [name]: shape });
  for (const t of ['light', 'dark']) fs.writeFileSync(path.join(OUT, `${name}-${t}.svg`), proteinSvg(shape, { theme: t }));
  console.log(`\nAdded "${name}", view ${n} (${list[n - 1].label}).\n  SVG:    exports/proteins/${name}-light.svg and ${name}-dark.svg\n  Cite:   PDB ${id}${info.doi ? `, https://doi.org/${info.doi}` : ''}${s.half ? '\n          Membrane position from OPM, https://opm.phar.umich.edu' : ''}\n  Not shown: bound drugs, lipids, ions, water and sugars. Check the view against ${`https://www.rcsb.org/3d-view/${id}`}`);
}
main().catch((e) => stop(e.message));
