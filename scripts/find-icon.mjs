#!/usr/bin/env node
/**
 * scripts/find-icon.mjs
 * Search the built-in icon library (kit/icons) by keyword, title, tag, or synonym.
 * Other names count too ("PMN" finds neutrophil, "thrombocyte" finds platelets) via scripts/icon-lib/synonyms.mjs.
 *
 * Usage:
 *   node scripts/find-icon.mjs <keyword>           # Search built-in icons (offline)
 *   node scripts/find-icon.mjs <keyword> --online  # Also query EBI OLS4 ontologies for synonyms (cached locally)
 */
import { expand } from './icon-lib/synonyms.mjs';
import { ICONS } from '../kit/icons/index.mjs';

const args = process.argv.slice(2);
const query = args[0];
if (!query || query.startsWith('--')) { console.log('Usage: node scripts/find-icon.mjs <keyword> [--online]'); process.exit(1); }
const online = args.includes('--online');
const terms = await expand(query, { online });

const has = (it, t) => {
  const text = ` ${[it.title, it.id.replace(/-/g, ' '), ...(it.tags ?? [])].join(' ').toLowerCase()} `;
  return t.split(' ').every((w) => [w, w.replace(/s$/, '')].some((v) => v && text.includes(` ${v}`)));
};
const own = ICONS.map((it) => ({ it, via: terms.find((t) => has(it, t)) })).filter((x) => x.via);
own.sort((a, b) => (a.via === terms[0] ? 0 : 1) - (b.via === terms[0] ? 0 : 1));
if (!own.length) {
  console.log(`No icon matched "${query}"${terms.length > 1 ? ` (or ${terms.slice(1, 4).join(', ')})` : ''}.`);
  process.exit(0);
}
console.log(`Matched ${own.length} icon${own.length === 1 ? '' : 's'}:`);
for (const { it, via } of own.slice(0, 25)) console.log(`  ${it.id.padEnd(30)} ${it.title}${via !== terms[0] ? `  (as "${via}")` : ''}`);
