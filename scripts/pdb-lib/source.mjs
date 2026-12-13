/**
 * scripts/pdb-lib/source.mjs
 * Get structures: coordinates and details from the RCSB Protein Data Bank, and the measured place of a membrane protein in
 * its bilayer from OPM (Orientations of Proteins in Membranes). Downloads are kept in assets/.pdb-cache/, which git ignores.
 */
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

const CACHE = path.join(ROOT, 'assets', '.pdb-cache');
const MAX_MB = 150;

/** '1okc', 'PDB:1OKC', 'pdb_00001okc' and rcsb.org links all become '1OKC'. */
export function readId(text) {
  const m = String(text ?? '').trim().match(/^(?:https?:\/\/(?:www\.)?rcsb\.org\/structure\/)?(?:pdb:)?(?:pdb_0000)?([1-9][a-z0-9]{3})\/?$/i);
  return m ? m[1].toUpperCase() : null;
}

async function get(url, options = {}) {
  let res;
  try { res = await fetch(url, { ...options, signal: AbortSignal.timeout(180000) }); } catch (e) { throw new Error(`Could not reach ${new URL(url).host} (${e.cause?.code ?? e.message}). Check your connection and try again.`); }
  return res;
}
/** Download once. Returns null when the file does not exist at the source. */
async function file(url, name) {
  const at = path.join(CACHE, name);
  if (fs.existsSync(at)) return fs.readFileSync(at);
  const res = await get(url);
  if (res.status === 404 || res.status === 403) return null;
  if (!res.ok) throw new Error(`${new URL(url).host} answered with error ${res.status}. Try again later.`);
  if (Number(res.headers.get('content-length')) > MAX_MB * 1e6) throw new Error(`${name} is larger than ${MAX_MB} MB, which is too big to draw.`);
  const data = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(CACHE, { recursive: true }); fs.writeFileSync(`${at}.tmp`, data); fs.renameSync(`${at}.tmp`, at);
  return data;
}

/** Title, method, species, paper and chain names for one entry. */
export async function details(id) {
  const query = `{entry(entry_id:"${id}"){struct{title} exptl{method} rcsb_entry_info{resolution_combined} rcsb_primary_citation{pdbx_database_id_DOI pdbx_database_id_PubMed} polymer_entities{entity_poly{rcsb_entity_polymer_type} rcsb_polymer_entity{pdbx_description} rcsb_entity_source_organism{ncbi_scientific_name} rcsb_polymer_entity_container_identifiers{entity_id auth_asym_ids}}}}`;
  const res = await get('https://data.rcsb.org/graphql', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query }) });
  if (!res.ok) throw new Error(`The Protein Data Bank answered with error ${res.status}. Try again later.`);
  const e = (await res.json()).data?.entry;
  if (!e) return null;
  const entities = (e.polymer_entities ?? []).map((p) => ({ id: Number(p.rcsb_polymer_entity_container_identifiers.entity_id), name: p.rcsb_polymer_entity?.pdbx_description ?? 'Unnamed chain', type: p.entity_poly?.rcsb_entity_polymer_type ?? '', chains: p.rcsb_polymer_entity_container_identifiers.auth_asym_ids ?? [], species: (p.rcsb_entity_source_organism ?? []).map((o) => o.ncbi_scientific_name).filter(Boolean) }));
  return {
    title: e.struct?.title ?? id, method: (e.exptl ?? []).map((x) => x.method.toLowerCase()).join(', '), resolution: e.rcsb_entry_info?.resolution_combined?.[0] ?? null,
    species: [...new Set(entities.flatMap((p) => p.species))], doi: e.rcsb_primary_citation?.pdbx_database_id_DOI ?? null, pmid: e.rcsb_primary_citation?.pdbx_database_id_PubMed ?? null, entities,
  };
}

/** Find entries by name. Only the search words are sent. */
export async function searchPdb(text, rows = 10) {
  const query = { query: { type: 'terminal', service: 'full_text', parameters: { value: text } }, return_type: 'entry', request_options: { paginate: { start: 0, rows } } };
  const res = await get('https://search.rcsb.org/rcsbsearch/v2/query', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(query) });
  if (res.status === 204) return [];
  if (!res.ok) throw new Error(`The Protein Data Bank search answered with error ${res.status}. Try again later.`);
  return Promise.all(((await res.json()).result_set ?? []).map(async (r) => ({ id: r.identifier, ...(await details(r.identifier)) })));
}

/** Heavy polymer atoms of the first model, first alternate position: coordinates in one flat array, plus chain and entity per atom. */
export function readCif(text) {
  const xyz = []; const chain = []; const entity = []; let cols = null; let model = null;
  for (let a = 0; a < text.length;) {
    let b = text.indexOf('\n', a); if (b < 0) b = text.length;
    const c = text.charCodeAt(a);
    if (c === 95 && text.startsWith('_atom_site.', a)) (cols ??= []).push(text.slice(a + 11, b).trim());
    else if (cols?.length && (text.startsWith('ATOM', a) || text.startsWith('HETATM', a))) {
      cols.ix ??= Object.fromEntries(cols.map((n, i) => [n, i])); const k = cols.ix; const p = text.slice(a, b).trim().split(/\s+/);
      const m = p[k.pdbx_PDB_model_num]; model ??= m;
      if (p.length === cols.length && m === model && p[k.label_seq_id] !== '.' && !/^[HD]$/.test(p[k.type_symbol]) && /^[.?A1]$/.test(p[k.label_alt_id])) {
        xyz.push(Number(p[k.Cartn_x]), Number(p[k.Cartn_y]), Number(p[k.Cartn_z])); chain.push(p[k.auth_asym_id]); entity.push(Number(p[k.label_entity_id]));
      }
    } else if (cols?.ix && c === 35) break;
    a = b + 1;
  }
  return { xyz, chain, entity };
}
/** OPM file: membrane normal along z, middle at z = 0, outer side up. */
export function readOpm(text, entities) {
  const xyz = []; const chain = []; const entity = []; const of = new Map(entities.flatMap((e) => e.chains.map((c) => [c, e.id])));
  const half = Number(text.match(/1\/2 of bilayer thickness:\s*([\d.]+)/)?.[1]); let ended = false;
  for (const l of text.split('\n')) {
    if (l.startsWith('ENDMDL')) ended = true;
    if (ended || !(l.startsWith('ATOM') || (l.startsWith('HETATM') && l.slice(17, 20) === 'MSE'))) continue;
    if (/^[HD]$/.test(l.slice(76, 78).trim() || l.slice(12, 16).trim().replace(/^\d+/, '')[0]) || !/[ A1]/.test(l[16])) continue;
    const c = l[21]; const v = [l.slice(30, 38), l.slice(38, 46), l.slice(46, 54)].map(Number); if (v.some(Number.isNaN)) continue;
    xyz.push(...v); chain.push(c); entity.push(of.get(c) ?? 0);
  }
  return xyz.length && half ? { xyz, chain, entity, half } : null;
}

/**
 * Coordinates for an entry. assembly 1 is the form the protein is thought to take in life; 0 is the file as deposited.
 * Membrane proteins come from OPM when it has them, unless an assembly was asked for.
 */
export async function structure(id, info, { assembly = null, membrane = true } = {}) {
  if (membrane && assembly === null) {
    const opm = await file(`https://opm-assets.storage.googleapis.com/pdb/${id.toLowerCase()}.pdb`, `${id}-opm.pdb`).catch(() => null);
    const got = opm && readOpm(opm.toString('utf8'), info.entities);
    if (got) {
      // only proteins that cross the membrane are drawn in it; ones that just touch its surface are drawn alone
      let up = 0; let down = 0; for (let i = 2; i < got.xyz.length; i += 3) { if (got.xyz[i] > got.half * 0.6) up++; else if (got.xyz[i] < -got.half * 0.6) down++; }
      if (Math.min(up, down) > got.chain.length * 0.01) return { ...got, from: 'OPM' };
    }
  }
  const n = assembly ?? 1;
  const data = (n > 0 && await file(`https://files.rcsb.org/download/${id}-assembly${n}.cif.gz`, `${id}-assembly${n}.cif.gz`)) || null;
  if (!data && assembly > 0) throw new Error(`${id} has no assembly ${assembly}.`);
  const raw = data ?? await file(`https://files.rcsb.org/download/${id}.cif.gz`, `${id}.cif.gz`);
  if (!raw) throw new Error(`The Protein Data Bank has no coordinate file for ${id}.`);
  const got = readCif(gunzipSync(raw, { maxOutputLength: 2 ** 29 - 64 }).toString('latin1'));
  return { ...got, from: data ? `assembly ${n}` : 'deposited file' };
}
