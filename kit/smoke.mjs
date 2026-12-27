import assert from "node:assert/strict";
import { blobOf, blobSvg, membraneOf, membraneSvg } from "./blob.mjs";
import { branchPieces, branchSvg } from "./branch.mjs";
import { helixOf, helixSvg, moleculeOf, moleculeSvg, ribbonOf, ribbonSvg } from "./chem.mjs";
import { bioAudit } from "./bio-audit.mjs";

const projection = { origin: [120, 100], scale: 2, azimuth: 45, elevation: 30 };
const ring = [
  [-4, -3, 0],
  [3, -4, 0],
  [5, 1, 0],
  [1, 5, 0],
  [-4, 2, 0],
];
const blob = blobOf(ring, projection, { id: "cell", tone: "hi" });
assert.equal(blob.kind, "blob");
assert.match(blobSvg(blob), /bio-blob-highlight/);
assert.match(membraneSvg(membraneOf(ring, ring.map(([x, y, z]) => [x * 0.8, y * 0.8, z]), projection)), /fill-rule="evenodd"/);

const branches = branchPieces([[0, 0, 0], [8, 1, 2], [15, 5, 3], [24, 8, 1]], (t) => 1.5 - t, projection, { maxLength: 6 });
assert.ok(branches.length > 1);
assert.ok(branches.every((piece) => Number.isFinite(piece.depth)));
assert.match(branchSvg(branches[0]), /tb-body/);

const molecule = moleculeOf(
  [
    { element: "C", position: [0, 0, 0] },
    { element: "O", position: [2, 0, 0] },
    { element: "H", position: [3, 1, 0] },
  ],
  [[0, 1], [1, 2]],
);
assert.match(moleculeSvg(molecule, projection), /data-element="O"/);
assert.throws(() => moleculeOf([{ position: [0, 0, 0] }], [[0, 1]]), RangeError);
const helix = helixOf({ center: [0, 0, 0], radius: 1.4, turns: 1.5 }, projection);
assert.equal(helix.paths.length, 2);
assert.match(helixSvg(helix), /bio-helix-rung/);
assert.match(ribbonSvg(ribbonOf([[0, 0, 0], [3, 0, 1], [6, 2, 1]], projection)), /bio-ribbon/);

const validAudit = bioAudit({
  membranes: [{ id: "cell", boundary: ring }, { id: "nucleus", boundary: ring.map(([x, y, z]) => [x * 0.6, y * 0.6, z]) }],
  parts: ["cell", "nucleus"],
  labels: [{ text: "Nucleus", partId: "nucleus" }],
  unitsPerMicron: 2,
  measurements: [{ name: "known diameter", worldUnits: 8, microns: 4 }],
});
assert.equal(validAudit.ok, true);
const invalidAudit = bioAudit({
  membranes: [
    { id: "one", boundary: [[-2, 0, 0], [2, 0, 0], [2, 2, 0], [-2, 2, 0]] },
    { id: "two", boundary: [[0, -1, 0], [1, -1, 0], [1, 1, 0], [0, 1, 0]] },
  ],
  parts: [],
  labels: [{ text: "Missing", partId: "ghost" }],
  unitsPerMicron: 1,
  measurements: [{ name: "wrong scale", worldUnits: 10, microns: 2 }],
});
assert.equal(invalidAudit.ok, false);
assert.ok(invalidAudit.errors.some((error) => error.includes("intersect")));
assert.ok(invalidAudit.errors.some((error) => error.includes("missing part")));
assert.ok(invalidAudit.errors.some((error) => error.includes("unitsPerMicron")));

// Structures drawn from the Protein Data Bank: IDs, reading, views that never mirror a protein, and the traced result.
const { readId, readCif } = await import("../scripts/pdb-lib/source.mjs");
const { views, turned, trace } = await import("../scripts/pdb-lib/trace.mjs");
for (const text of ["4hhb", "PDB:4HHB", "pdb_00004hhb", "https://www.rcsb.org/structure/4HHB"]) assert.equal(readId(text), "4HHB");
for (const text of ["", "hemoglobin", "ABCD", "../x"]) assert.equal(readId(text), null);
const cif = ["loop_", ...["group_PDB", "type_symbol", "label_alt_id", "label_entity_id", "label_seq_id", "Cartn_x", "Cartn_y", "Cartn_z", "auth_asym_id", "pdbx_PDB_model_num"].map((k) => `_atom_site.${k}`), "ATOM C . 1 1 1.0 2.0 3.0 A 1", "ATOM H . 1 1 9 9 9 A 1", "ATOM C B 1 1 9 9 9 A 1", "HETATM O . 2 . 9 9 9 A 1", "ATOM C . 1 1 9 9 9 A 2", "#"].join("\n");
assert.deepEqual(readCif(cif), { xyz: [1, 2, 3], chain: ["A"], entity: [1] });
const atoms = { xyz: [], chain: [] };
for (let x = -30; x <= 30; x += 3) for (let y = -15; y <= 15; y += 3) for (let z = -9; z <= 9; z += 3) { atoms.xyz.push(y, z, x); atoms.chain.push(x < 0 ? "A" : "B"); }
const seenFrom = views(atoms);
for (const { basis } of seenFrom.list) for (const [r, u, f] of [basis, turned(basis, { turn: 25, tilt: 40, roll: 70 })]) {
  const cross = [r[1] * u[2] - r[2] * u[1], r[2] * u[0] - r[0] * u[2], r[0] * u[1] - r[1] * u[0]];
  assert.ok(cross.every((v, i) => Math.abs(v - f[i]) < 1e-6));
}
const traced = trace(atoms, atoms.chain.map((c) => (c === "A" ? 0 : 1)), 2, seenFrom.list[0].basis, seenFrom.origin);
assert.deepEqual(Object.keys(traced.parts), ["0", "1"]);
assert.ok(Math.abs(traced.box[2] - traced.box[0] - 65.2) < 1);
const { PDB_SHAPES, proteinShape, proteinSvg } = await import("./proteins.mjs");
for (const name of Object.keys(PDB_SHAPES)) { assert.match(proteinShape({ name }).svg, /data-pdb=/); for (const theme of ["light", "dark"]) assert.match(proteinSvg(name, { theme }), /^<svg [^>]*viewBox=/); }

// Icon library: every icon renders cleanly in both themes without NaN/undefined/CSS vars, and formulas match.
const { ICONS, icon, iconSvg } = await import("./icons/index.mjs");
const { MOLECULES, formulaOf } = await import("./icons/molecules.mjs");
const seenIds = new Set();
for (const [key, m] of Object.entries(MOLECULES)) assert.equal(formulaOf(key), m.formula, `${key} formula mismatch`);
for (const it of ICONS) {
  assert.ok(!seenIds.has(it.id), `duplicate icon id: ${it.id}`);
  seenIds.add(it.id);
  for (const theme of ["light", "dark"]) {
    const svg = iconSvg(it.id, { theme });
    assert.match(svg, /^<svg [^>]*viewBox=/);
    assert.ok(!/NaN|undefined|var\(|Infinity/.test(svg), `bad value in ${it.id} (${theme})`);
  }
}
assert.match(icon("muscle", { x: 10, y: 20, size: 120 }).svg, /data-icon="muscle"/);

console.log("biology kit smoke checks passed");
