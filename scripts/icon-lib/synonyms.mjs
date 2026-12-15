/**
 * scripts/icon-lib/synonyms.mjs
 * Other names for the same thing, so a search for "PMN" also finds neutrophil and "thrombocyte" finds platelets.
 *   1. A short built-in list (always available, offline too).
 *   2. EBI's Ontology Lookup Service (OLS4): Cell Ontology, Uberon (anatomy) and ChEBI (chemicals). Each answer is kept in
 *      assets/.ontology-cache.json, which git ignores, so a term is asked about once and later searches work offline.
 * Only the search word itself is sent to OLS.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getJson } from './net.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const ONTOLOGY_CACHE = path.join(ROOT, 'assets', '.ontology-cache.json');
const OLS = 'https://www.ebi.ac.uk/ols4/api/search';

/** Each row is one search group: a word in it also searches the others. The first is the library's own word. */
const BUILT_IN = [
  ['neutrophil', 'pmn', 'polymorphonuclear neutrophil', 'polymorphonuclear leukocyte', 'neutrocyte', 'granulocyte'],
  ['platelets', 'platelet', 'thrombocyte', 'thrombocytes', 'blood platelet'],
  ['red blood cell', 'erythrocyte', 'rbc', 'red cell'],
  ['white blood cell', 'leukocyte', 'leucocyte', 'wbc'],
  ['t cell', 't lymphocyte', 't-cell'], ['b cell', 'b lymphocyte', 'b-cell', 'plasma cell'],
  ['macrophage', 'histiocyte', 'phagocyte'], ['monocyte', 'mononuclear phagocyte'],
  ['adipocyte', 'fat cell', 'lipocyte'], ['hepatocyte', 'liver cell'], ['neuron', 'nerve cell', 'neurone'],
  ['podocyte', 'glomerular visceral epithelial cell'], ['endothelial cell', 'endothelium', 'endothelial'],
  ['muscle', 'myocyte', 'muscle fiber', 'muscle fibre', 'skeletal muscle'], ['cardiomyocyte', 'heart muscle cell', 'cardiac myocyte'],
  ['kidney', 'renal', 'nephros'], ['liver', 'hepatic'], ['heart', 'cardiac'], ['lungs', 'lung', 'pulmonary'], ['brain', 'cerebral', 'encephalon'],
  ['stomach', 'gastric'], ['intestines', 'intestine', 'gut', 'bowel'], ['skin', 'cutaneous', 'dermal', 'epidermis'], ['bone', 'osseous'],
  ['blood vessel', 'vessel', 'vascular', 'artery', 'vein'], ['bladder', 'urinary bladder', 'vesical'], ['thyroid', 'thyroid gland'],
  ['mitochondrion', 'mitochondria', 'mitochondrial'], ['rough er', 'rough endoplasmic reticulum', 'endoplasmic reticulum', 'er'],
  ['nucleus', 'cell nucleus'], ['golgi', 'golgi apparatus', 'golgi complex'],
  ['glucose', 'dextrose', 'blood sugar', 'd-glucose'], ['vasopressin', 'adh', 'antidiuretic hormone', 'arginine vasopressin', 'avp'],
  ['adrenaline', 'epinephrine'], ['noradrenaline', 'norepinephrine'], ['water', 'h2o'], ['lactate', 'lactic acid'], ['pyruvate', 'pyruvic acid'],
];
const norm = (t) => String(t).toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();

let cache;
const load = () => { if (!cache) { try { cache = JSON.parse(fs.readFileSync(ONTOLOGY_CACHE, 'utf8')); } catch { cache = { note: 'Synonyms from EBI OLS4 (Cell Ontology, Uberon, ChEBI). Safe to delete; rebuilt as you search.', terms: {} }; } } return cache; };
const save = () => { fs.mkdirSync(path.dirname(ONTOLOGY_CACHE), { recursive: true }); fs.writeFileSync(`${ONTOLOGY_CACHE}.tmp`, `${JSON.stringify(cache, null, 1)}\n`); fs.renameSync(`${ONTOLOGY_CACHE}.tmp`, ONTOLOGY_CACHE); };

/** Built-in and cached synonyms only: never goes online. */
export function synonymsOffline(query) {
  const q = norm(query); const out = new Set([q]);
  for (const row of BUILT_IN) if (row.some((t) => norm(t) === q)) row.forEach((t) => out.add(norm(t)));
  for (const t of load().terms[q]?.terms ?? []) out.add(norm(t));
  // also expand the ontology's names through the built-in list ("PMN" -> neutrophil -> neutrophils' other names)
  for (const t of [...out]) for (const row of BUILT_IN) if (row.some((r) => norm(r) === t)) row.forEach((r) => out.add(norm(r)));
  return [...out];
}

/** Ask OLS once per term (exact label or synonym match, in the ontology that defines it), then answer from the cache. */
export async function lookupOntology(query, { refresh = false } = {}) {
  const q = norm(query); const c = load();
  if (!q || (c.terms[q] && !refresh)) return c.terms[q] ?? null;
  const url = `${OLS}?q=${encodeURIComponent(q)}&ontology=cl,uberon,chebi&queryFields=label,synonym&exact=true&rows=10&fieldList=label,obo_id,ontology_name,exact_synonyms,is_defining_ontology`;
  const docs = (await getJson(url, { timeout: 20000 }))?.response?.docs ?? [];
  const keep = docs.filter((d) => d.is_defining_ontology !== false);
  const simple = (t) => t.replace(/^(mature|immature|anucleate|enucleate|[dl]|alpha|beta)[- ]/i, '');
  const terms = [...new Set(keep.flatMap((d) => [d.label, simple(d.label), ...(d.exact_synonyms ?? [])]).map(norm).filter((t) => t && t.length <= 40 && t !== q && /^[a-z0-9 ,'()+-]+$/.test(t)))].slice(0, 10);
  c.terms[q] = { at: new Date().toLocaleDateString('en-CA'), ids: [...new Set(keep.map((d) => d.obo_id))].slice(0, 6), terms };
  save();
  return c.terms[q];
}

/** Every word to search for. Online: asks OLS the first time and caches it. Offline or on any error: built-in and cached only. */
export async function expand(query, { online = true } = {}) {
  if (online) { try { await lookupOntology(query); } catch { /* offline: the built-in list and cache still work */ } }
  return synonymsOffline(query);
}

/** Other names for one of the library's icons, for the search box of the icon page (built-in list and cache only). */
export function otherNames(it) {
  const text = ` ${[it.title, it.id.replace(/-/g, ' '), ...(it.tags ?? [])].map(norm).join(' ')} `;
  const has = (t) => text.includes(` ${norm(t)} `) || text.includes(` ${norm(t)}s `) || text.includes(` ${norm(t)},`);
  const out = new Set();
  for (const row of BUILT_IN) if (has(row[0])) row.forEach((t) => out.add(norm(t)));
  for (const [q, v] of Object.entries(load().terms)) if ((v.terms ?? []).some(has)) out.add(q);
  for (const t of [...out]) if (text.includes(` ${t} `)) out.delete(t);
  return [...out];
}
