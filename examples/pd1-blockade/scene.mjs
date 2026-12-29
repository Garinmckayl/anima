export function build({ blob, hot }) {
  const f = (v) => +v.toFixed(1),
    N = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const P = (d, c = "s-l", x = "") => `<path class="${c}" d="${d}" ${x}/>`;
  const C = (x, y, r, c = "s-dot") => `<circle class="${c}" cx="${f(x)}" cy="${f(y)}" r="${r}"/>`;
  const G = (s, x = "") => `<g ${x}>${s}</g>`;
  const heads = (d, id = "") => P(d, "s-ho", id && `id="${id}a"`) + P(d, "s-hi", id && `id="${id}b"`);
  const tails = (d, id = "") => P(d, "s-tail", id && `id="${id}"`);
  const helix = (x, y0, y1, c = "") =>
    G(
      `<rect x="${x - 5.5}" y="${y0}" width="11" height="${y1 - y0}" rx="5.5"/>` +
        P(
          N(Math.floor((y1 - y0 - 6) / 4), (i) => `M${x - 4} ${y0 + 4 + i * 4}q4 4 8 1`),
          "s-fine",
        ),
      `class="s-helix ${c}"`,
    );
  // Immunoglobulin-like fold: volume plus antiparallel strand contours
  const ig = (x, y, rx, ry, p = 0) =>
    blob(x, y, rx, ry, p, 0.025, "hi") +
    P(
      N(4, (i) => {
        const a = x - rx * 0.57 + i * rx * 0.38,
          h = ry * (i % 3 ? 0.62 : 0.42);
        return `M${f(a)} ${f(y - h)}q${f(rx * 0.22)} ${f(h)} 0 ${f(h * 2)}`;
      }) +
        `M${f(x - rx * 0.57)} ${f(y - ry * 0.42)}q${f(rx * 0.2)} ${f(-ry * 0.35)} ${f(rx * 0.38)} ${f(-ry * 0.2)}M${f(x + rx * 0.19)} ${f(y + ry * 0.62)}q${f(rx * 0.2)} ${f(ry * 0.15)} ${f(rx * 0.38)} ${f(-ry * 0.2)}`,
      "s-strand",
    ) +
    P(
      `M${f(x - rx * 0.5)} ${f(y - ry * 0.55)}Q${x} ${f(y - ry * 0.98)} ${f(x + rx * 0.5)} ${f(y - ry * 0.55)}`,
      "s-shine",
    );
  const ring = (x, y, rx, ry, p, w, n, fn) =>
    N(n, (i) => {
      const a = (i / n) * Math.PI * 2,
        k = 1 + w * Math.sin(a * 3 + p) + (w / 2) * Math.cos(a * 5 - p);
      return fn(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k, a);
    });
  const nucleus = (x, y, rx, ry, p, w) =>
    blob(x, y, rx, ry, p, w, "mid") +
    blob(x, y, rx - 5, ry - 5, p, w, "mid") +
    ring(x, y, rx - 2.5, ry - 2.5, p, w, 44, (a, b) => C(a, b, 2.1, "s-pore")) +
    P(
      N(80, (i) => {
        const r = Math.sqrt((i + 0.5) / 80) * 0.79,
          a = i * 2.4;
        return `M${f(x + Math.cos(a) * rx * r)} ${f(y + Math.sin(a) * ry * r)}q${f(5 * Math.cos(i))} ${f(-6 * Math.sin(i))} 6 1t${f(4 * Math.sin(i * 2))} 4`;
      }),
      "s-chrom",
    ) +
    ring(x, y, rx - 12, ry - 11, p, w, 48, (a, b, q) =>
      P(
        `M${f(a)} ${f(b)}q${f(-6 * Math.cos(q))} ${f(-5 * Math.sin(q))} ${f(4 * Math.sin(q))} ${f(-5 * Math.cos(q))}`,
        "s-chrom",
      ),
    ) +
    blob(x + rx * 0.2, y + ry * 0.08, rx * 0.18, ry * 0.22, 2, 0.06, "hi") +
    N(16, (i) =>
      C(
        x + rx * 0.2 + Math.cos(i * 2.4) * rx * 0.035 * Math.sqrt(i),
        y + ry * 0.08 + Math.sin(i * 2.4) * ry * 0.04 * Math.sqrt(i),
        0.8,
      ),
    );
  const mito = (x, y, rx, ry, r) =>
    G(
      blob(0, 0, rx, ry, 1, 0.02, "hi") +
        blob(0, 0, rx - 3.5, ry - 3.5, 1, 0.02, "mid") +
        N(7, (i) => {
          const a = (i - 3) * rx * 0.23,
            h = (ry - 5) * Math.sqrt(1 - (a / rx) ** 2),
            s = i % 2 ? 1 : -1;
          return P(`M${f(a - 2)} ${f(s * h)}V${f(-s * h * 0.35)}q2 ${-s * 4} 4 0V${f(s * h)}`, "s-crista");
        }) +
        N(9, (i) => C((i - 4) * rx * 0.17, Math.sin(i * 3) * ry * 0.35, 0.8)),
      `transform="translate(${x} ${y}) rotate(${r})"`,
    );
  const label = (s, x, y, an, d, id = "", c = "") => {
    const [x0, y0, u, v] = d.match(/-?[\d.]+/g).map(Number);
    const end = d.includes("H") ? [u, y0] : d.includes("V") ? [x0, u] : [u, v];
    return G(
      P(d, "s-lead") + C(...end, 2) + `<text x="${x}" y="${y}" text-anchor="${an}">${s}</text>`,
      `${id && `id="${id}"`} class="s-label ${c}"`,
    );
  };
  const Tout = "M690 316H48Q36 316 36 296C36 130 120 64 330 64H630C840 64 924 130 924 296Q924 316 912 316H810";
  const Tin = "M690 292H64Q58 292 58 284C58 146 134 86 332 86H628C826 86 902 146 902 284Q902 292 896 292H810";
  const Tmid = "M690 304H56Q47 304 47 290C47 138 127 75 331 75H629C833 75 913 138 913 290Q913 304 904 304H810";
  const box = (a, b, c, d, r) =>
    `M${a + r} ${b}H${c - r}Q${c} ${b} ${c} ${b + r}V${d - r * 2}Q${c} ${d} ${c - r * 2} ${d}H${a + r * 2}Q${a} ${d} ${a} ${d - r * 2}V${b + r}Q${a} ${b} ${a + r} ${b}Z`;
  const Uo = box(36, 452, 924, 622, 18),
    Ui = box(58, 476, 902, 600, 12),
    Um = box(47, 464, 913, 611, 15);
  const speck = (y0, h, n) =>
    P(
      N(n, (i) => {
        const x = 82 + ((i * 137.7) % 790),
          y = y0 + ((i * 61.8) % h);
        return x > 535 && x < 600 && y > 230 && y < 266 ? "" : `M${f(x)} ${f(y)}h.01`;
      }),
      "s-speck",
    );
  const golgi =
    N(6, (i) => {
      const w = 70 - Math.abs(i - 2.4) * 5,
        y = 125 + i * 13;
      return (
        P(
          `M${480 - w} ${y}Q480 ${y + 23} ${480 + w} ${y}q8 -5 1 -9q-4 -2 -9 2Q480 ${y + 13} ${488 - w} ${y - 7}q-6 -4 -10 -1q-5 4 2 8Z`,
          "s-golgi",
        ) + P(`M${487 - w} ${y - 2}Q480 ${y + 18} ${473 + w} ${y - 2}`, "s-shine")
      );
    }) +
    [
      [405, 113],
      [556, 115],
      [415, 193],
      [548, 176],
      [446, 108],
      [512, 105],
      [438, 207],
      [511, 211],
    ]
      .map(([x, y], i) => blob(x, y, 5 + (i % 2), 5 + (i % 2), i, 0.02, "hi") + C(x, y, 1.6))
      .join("");
  const cent = G(
    N(9, (i) => `<rect x="-2" y="-10" width="4" height="7" rx="1.5" transform="rotate(${i * 40})"/>`) + C(0, 0, 2.5),
    `class="s-cent" transform="translate(408 224)"`,
  );
  const mt = [
    "M418 224C470 214 625 238 755 282",
    "M417 220C530 224 650 190 710 105",
    "M411 214C399 170 393 125 398 94",
    "M398 224C350 260 200 278 78 268",
    "M418 226C560 233 720 220 875 244",
  ]
    .map((d) => P(d, "s-mt") + P(d, "s-mt2"))
    .join("");
  const shell = (i) =>
    blob(0, 0, 28, 28, i, 0, "mid") +
    `<circle class="s-gh" r="28"/><circle class="s-gh" r="20"/><circle class="s-gt" r="24"/>`;
  const core = (i) =>
    G(
      blob(0, 0, 13, 12, i, 0.04, "hi") +
        N(24, (k) => C(Math.cos(k * 2.4) * 2.2 * Math.sqrt(k), Math.sin(k * 2.4) * 2.1 * Math.sqrt(k), 1, "s-grain")),
      `class="s-amber"`,
    );
  const ginfo =
    "Lytic granule: a membrane-bound secretory organelle with a dense core containing perforin and granzymes. Its drawn size is schematic.";
  const grans = [1, 2, 3].map((i) => hot("h-gran" + i, ginfo, G(shell(i) + core(i), `id="sg${i}"`))).join("");
  const tcr = G(
    helix(172, 288, 322) +
      helix(258, 288, 322) +
      helix(202, 288, 322) +
      helix(228, 288, 322) +
      helix(215, 288, 321) +
      P("M172 288q-10 -9 0 -16t-3 -12M258 288q10 -9 0 -16t3 -12M211 288q-8 -9 0 -20M219 288q8 -9 0 -20", "s-chain") +
      [
        [171, 271],
        [258, 271],
        [211, 273],
        [219, 273],
      ]
        .map(([x, y]) => C(x, y, 3, "s-ph"))
        .join("") +
      ig(172, 334, 12, 12, 1) +
      ig(258, 334, 12, 12, 2) +
      ig(200, 334, 14, 13, 3) +
      ig(230, 334, 14, 13, 1) +
      ig(200, 359, 14, 13, 2) +
      ig(230, 359, 14, 13, 4),
    `class="s-mint"`,
  );
  const mhc =
    helix(229, 446, 481) +
    P("M229 480q-7 6 0 12", "s-chain") +
    ig(229, 427, 14, 17, 1) +
    ig(201, 427, 13, 15, 3) +
    blob(215, 398, 32, 13, 1, 0.02, "hi") +
    P(
      N(7, (i) => `M${193 + i * 7} 394q-3 6 1 11`),
      "s-strand",
    ) +
    P("M187 389q4 -8 8 0t8 0t8 0t8 0t8 0t8 0t8 0", "s-ribbon") +
    N(8, (i) => C(198 + i * 5, 379 + Math.sin(i * 1.4) * 1.5, 3, "s-pep"));
  const pd1 = G(
    helix(470, 288, 323) +
      P("M470 323q-5 5 0 10M470 288q-10 -8 0 -16t0 -17", "s-chain") +
      C(471, 277, 3, "s-ph") +
      C(471, 261, 3, "s-ph") +
      ig(470, 350, 22, 19, 1) +
      P("M489 345l6 -4m-6 8h7M451 345l-6 -4", "s-glyc"),
    `class="s-coral"`,
  );
  const pdl = G(
    helix(0, 446, 481) +
      P("M0 480q8 6 0 12M0 446v-6", "s-chain") +
      ig(0, 424, 17, 17, 2) +
      ig(0, 388, 20, 18, 4) +
      P("M16 422l7 -4m-7 8h7", "s-glyc"),
    `id="s-pdl" class="s-coral"`,
  );
  const arm = (s) =>
    G(
      ig(-24, -6, 13, 7, 1) +
        ig(-24, 6, 13, 7, 2) +
        ig(-49, -6, 13, 7, 3) +
        ig(-49, 6, 13, 7, 4) +
        P("M-37 -9v18M-60 -5l-4 3m4 4l-4 2", "s-fine"),
      `transform="scale(${s} 1) rotate(33)"`,
    );
  const ab = G(
    P("M-5 -3Q-3 5 -7 10M5 -3Q3 5 7 10M-4 3h8M-4 6h8", "s-chain") +
      arm(1) +
      arm(-1) +
      ig(-7, 15, 7, 10, 1) +
      ig(7, 15, 7, 10, 2) +
      ig(-7, 32, 7, 9, 3) +
      ig(7, 32, 7, 9, 4),
    `id="s-ab" class="s-blue"`,
  );
  const cd28 = G(
    helix(611, 288, 322) +
      helix(629, 288, 322) +
      P("M611 288q-8 -8 0 -15v-9M629 288q8 -8 0 -15v-9M617 330h6", "s-chain") +
      C(611, 270, 3, "s-ph s-c28") +
      C(629, 270, 3, "s-ph s-c28") +
      ig(611, 335, 10, 14, 1) +
      ig(629, 335, 10, 14, 3),
    `class="s-mint"`,
  );
  const er = N(5, (i) => {
    const d = `M${427 + (i % 2) * 8} ${510 + i * 14}c28 -10 48 10 74 0s48 -9 ${72 - (i % 2) * 8} 0`;
    return P(d, "s-er") + P(d, "s-er2") + P(d, "s-ribo", `transform="translate(0 -6)"`);
  });
  const actin = N(5, (i) => {
    const d = `M${78 + i * 17} ${483 + (i % 3) * 5}Q${300 + i * 60} ${493 - (i % 2) * 7} ${884 - i * 13} ${484 + (i % 3) * 4}`;
    return P(d, "s-act") + P(d, "s-act2");
  });
  const body =
    `<g class="scene" id="syn">` +
    hot(
      "h-tcell",
      "Cytotoxic T cell cutaway. The enlarged contact faces a tumor cell. TCR recognition continues in both phases; PD-1 signaling changes the response.",
      P(Tout + "Z", "s-band") + P(Tin + "Z", "s-cyto") + P(Tin + "Z", "s-tint", `id="s-tint"`) + speck(96, 185, 210),
    ) +
    hot(
      "h-mt",
      "Microtubules and centrosome. Microtubules guide granule traffic toward the immune synapse; only selected filaments are shown.",
      mt + cent,
    ) +
    hot(
      "h-nuc",
      "Lobed T cell nucleus, with a double envelope, nuclear pores, chromatin and nucleolus.",
      nucleus(250, 165, 112, 66, 0.4, 0.1),
    ) +
    hot(
      "h-golgi",
      "Golgi apparatus: stacked cisternae and small vesicles that process and sort secretory cargo.",
      golgi,
    ) +
    hot(
      "h-mito",
      "Mitochondria, cut open to show their folded inner membrane.",
      mito(590, 205, 33, 16, -8) + mito(92, 240, 25, 14, -62),
    ) +
    hot(
      "h-tmem",
      "T cell plasma membrane: two leaflets of lipid headgroups with hydrophobic tails between them.",
      tails(Tmid) + heads(Tout) + heads(Tin),
    ) +
    hot(
      "h-tumor",
      "Tumor cell cutaway. PD-L1 expression varies between tumors, and checkpoint blockade does not work for everyone.",
      P(Uo, "s-band") +
        P(Ui, "s-cyto") +
        speck(484, 110, 150) +
        actin +
        nucleus(300, 547, 104, 38, 1.2, 0.06) +
        er +
        mito(700, 545, 42, 18, 5) +
        mito(805, 561, 30, 15, -12) +
        N(9, (i) => blob(610 + (i % 3) * 13, 511 + Math.floor(i / 3) * 28, 4 + (i % 2), 4 + (i % 2), i, 0.02, "hi")) +
        N(5, (i) => blob(105 + i * 15, 516 + ((i * 13) % 49), 5, 5, i, 0.03, "hi")) +
        tails(Um) +
        heads(Uo) +
        heads(Ui),
    ) +
    P("M225 277C330 284 430 284 600 278S672 270 706 230", "s-sig", `id="s-sig"`) +
    N(12, (i) => C(0, 0, 2.8, "s-m-dot")) +
    hot(
      "h-tcr",
      "T cell receptor with CD3 signaling subunits. It recognizes the peptide and MHC class I together. This contact stays present in both phases.",
      tcr,
    ) +
    hot(
      "h-mhc",
      "Peptide-MHC class I on the tumor cell. The peptide lies in the groove; beta-2 microglobulin supports the MHC heavy chain.",
      G(mhc),
    ) +
    hot(
      "h-cd28",
      "CD28, a costimulatory receptor. Reconstitution and cell experiments in PMID 28280247 identified it as a primary target of PD-1-associated SHP2. Its ligand is not drawn.",
      cd28,
    ) +
    hot(
      "h-pd1",
      "PD-1 on the T cell. PD-L1 ligation recruits phosphatase to its cytoplasmic tail and restrains T cell signaling.",
      pd1,
    ) +
    hot(
      "h-pdl",
      "PD-L1 on the tumor cell. It binds PD-1 in the first phase, but cannot engage the antibody-occupied PD-1 in the second.",
      pdl,
    ) +
    hot(
      "h-shp",
      "SHP2 phosphatase is recruited to ligated PD-1. In this model it dephosphorylates CD28; other signaling targets are omitted.",
      G(ig(0, 0, 16, 12, 2), `id="s-shp" class="s-coral"`),
    ) +
    G(P("M518 273H600M602 266v14", "s-stop") + N(5, () => C(0, 273, 2.6, "s-c-dot")), `id="s-inh"`) +
    hot(
      "h-ab",
      "Anti-PD-1 antibody: a Y-shaped IgG. One Fab arm occupies PD-1 and blocks PD-L1. The antibody does not itself transport granule contents.",
      ab,
    ) +
    grans +
    G(
      P("", "s-memfill", `id="s-of"`) +
        P("", "s-lumen", `id="s-ol"`) +
        tails("", "s-ot") +
        P("", "s-gt", `id="s-or"`) +
        heads("", "s-oo") +
        heads("", "s-oi"),
    ) +
    hot(
      "h-gran0",
      ginfo + " Here it fuses with the plasma membrane by exocytosis, opening directly to the cleft.",
      G(shell(0), `id="sg0"`) + G(core(0), `id="sg0c"`),
    ) +
    hot(
      "h-rel",
      "Perforin and granzymes released into the synaptic cleft toward the tumor cell. This is a possible response, not a guaranteed one; tumor killing is not shown.",
      G(N(30, (i) => G(i % 3 ? C(0, 0, 2.8, "s-gz") : P("M-4 -2Q0 -5 4 -2L3 3Q0 1 -3 3Z", "s-gz"), `class="s-p"`))),
    ) +
    label("cytotoxic T cell", 26, 42, "start", "M106 49V116") +
    label("nucleus", 250, 42, "middle", "M250 49V105") +
    label("Golgi", 480, 42, "middle", "M480 49V124") +
    label("mitochondrion", 590, 42, "middle", "M590 49V190") +
    label("lytic granule", 775, 42, "middle", "M775 49L775 113", "s-lg") +
    `<text id="s-state" class="s-state" x="934" y="42" text-anchor="end"></text>` +
    label("CD3", 130, 336, "end", "M136 331H161") +
    label("TCR", 130, 361, "end", "M136 356H187") +
    label("peptide", 130, 385, "end", "M136 380H197") +
    label("MHC-I", 130, 411, "end", "M136 406H187") +
    label("PD-1", 318, 350, "start", "M362 345H449") +
    label("PD-L1", 318, 430, "start", "M371 425H385", "s-ll") +
    label("SHP2", 550, 255, "start", "M546 250L513 257", "s-ls") +
    label("CD28", 652, 341, "start", "M648 336H638") +
    label("anti-PD-1", 590, 431, "start", "M585 426L538 426", "s-la", "s-tb") +
    G(
      `<text x="841" y="361">perforin +</text><text x="841" y="382">granzymes</text><text x="841" y="406">possible</text><text x="841" y="427">response</text>`,
      `id="s-lr" class="s-label s-ta"`,
    ) +
    label("tumor cell", 26, 650, "start", "M96 634V622") +
    label("nucleus", 300, 650, "middle", "M300 634V583") +
    label("rough ER", 500, 650, "middle", "M500 634V566") +
    label("mitochondrion", 700, 650, "middle", "M700 634V562") +
    label("actin", 860, 650, "middle", "M860 634V487") +
    [26, 342, 650].map((x, i) => `<text class="s-step" id="s-s${i}" x="${x}" y="685"></text>`).join("") +
    `</g>`;
  const css = `
.scene{--bg:#141414;--cy:#1b1b1b;--bd:#292929;--ink:#e5e5e2;--mid:#a0a09c;--lo:#646461;--fa:#3c3c3a;--mint:#72e0b5;--amber:#f0bd62;--coral:#f28a78;--blue:#83b8f4}
body[data-theme=light] .scene{--bg:#fafaf7;--cy:#f0f0ec;--bd:#deded8;--ink:#242422;--mid:#62625e;--lo:#92928c;--fa:#c6c6bf;--mint:#087b56;--amber:#956000;--coral:#b83e2c;--blue:#266caf}
.scene path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.scene text{font:16px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:var(--ink);stroke:none}
.scene .s-band,.scene .s-memfill{fill:var(--bd)}.scene .s-cyto{fill:var(--cy)}.scene .s-lumen{fill:var(--bg)}
.scene .s-tint{pointer-events:none}
.s-ho{stroke:var(--mid);stroke-width:7;stroke-dasharray:0 7.5}.s-hi{stroke:var(--bg);stroke-width:5;stroke-dasharray:0 7.5}
.scene .s-tail{stroke:var(--lo);stroke-width:14;stroke-dasharray:1 2.75;stroke-linecap:butt}
.s-gh{fill:none;stroke:var(--mid);stroke-width:3;stroke-dasharray:0 4;stroke-linecap:round}
.scene .s-gt{fill:none;stroke:var(--lo);stroke-width:5;stroke-dasharray:.8 2.4;stroke-linecap:butt}
.s-l{stroke:var(--mid)}.s-fine,.s-strand{stroke:var(--mid);stroke-width:.8}.s-strand{stroke-width:1.2}
.s-shine{stroke:var(--ink);stroke-width:.7;opacity:.6}.s-chrom{stroke:var(--lo);stroke-width:.85}
.s-pore{fill:var(--bg);stroke:var(--mid);stroke-width:.7}.s-dot{fill:var(--mid)}
.s-speck{stroke:var(--fa);stroke-width:1.8}.scene .s-crista{fill:var(--cy);stroke:var(--mid);stroke-width:.9}
.scene .s-golgi{fill:var(--bd);stroke:var(--mid);stroke-width:1}
.s-mt,.s-er{stroke:var(--lo);stroke-width:3}.s-mt2{stroke:var(--cy);stroke-width:1.7;stroke-dasharray:4 2}
.scene .s-er{stroke:var(--mid);stroke-width:8}.s-er2{stroke:var(--bd);stroke-width:6.3}.s-ribo{stroke:var(--mid);stroke-width:2.6;stroke-dasharray:0 7}
.s-act{stroke:var(--lo);stroke-width:2.4}.s-act2{stroke:var(--cy);stroke-width:1;stroke-dasharray:2 3}
.s-cent rect{fill:var(--bd);stroke:var(--mid);stroke-width:.8}
.s-helix rect{fill:var(--bd);stroke:var(--k,var(--mid));stroke-width:1.1}.s-chain{stroke:var(--k,var(--mid));stroke-width:2}
.s-mint{--k:var(--mint)}.s-coral{--k:var(--coral)}.s-blue{--k:var(--blue)}.s-amber{--k:var(--amber)}
.s-mint .bio-blob-edge,.s-coral .bio-blob-edge,.s-blue .bio-blob-edge,.s-amber .bio-blob-edge{stroke:var(--k)}
.s-mint .bio-blob-base,.s-coral .bio-blob-base,.s-blue .bio-blob-base,.s-amber .bio-blob-base{fill:color-mix(in srgb,var(--k) 22%,var(--bg))}
:is(.s-mint,.s-coral,.s-blue) .s-strand{stroke:color-mix(in srgb,var(--k) 65%,var(--mid))}
.s-ph{fill:var(--k);stroke:var(--bg)}.s-pep{fill:var(--amber);stroke:var(--bg);stroke-width:.8}.s-ribbon{stroke:var(--ink);stroke-width:2.4}
.s-glyc{stroke:var(--mid);stroke-width:1.3}.s-grain{fill:var(--amber)}
.scene .s-gz{fill:var(--amber);stroke:var(--bg);stroke-width:.7}.s-p,.s-m-dot,.s-c-dot{pointer-events:none}
.s-sig{stroke:var(--mint);stroke-width:1.2;stroke-dasharray:2 5}.s-m-dot{fill:var(--mint)}
.s-stop{stroke:var(--coral);stroke-width:1.7}.s-c-dot{fill:var(--coral)}
.s-label{pointer-events:none}.s-lead{stroke:var(--mid);stroke-width:.9}.s-label circle{fill:var(--ink)}
.scene .s-tb text{fill:var(--blue)}.scene .s-ta text{fill:var(--amber)}
.scene .hot{outline:none}.scene .hot:focus-visible{filter:drop-shadow(0 0 3px var(--ink))}`;
  const script = `
const paint=(()=>{
const root=document.getElementById("syn"),q=i=>root.querySelector("#"+i),all=s=>[...root.querySelectorAll(s)];
const sig=q("s-sig"),sl=sig.getTotalLength(),md=all(".s-m-dot"),cd=all(".s-c-dot"),parts=all(".s-p"),c28=all(".s-c28");
const cl=v=>Math.max(0,Math.min(1,v)),mix=(a,b,u)=>a+(b-a)*u,op=(e,v)=>{e.style.opacity=v.toFixed(3)};
const tr=(e,x,y,s=1)=>e.setAttribute("transform","translate("+x.toFixed(2)+" "+y.toFixed(2)+") scale("+s.toFixed(3)+")");
const setD=(id,d)=>q(id).setAttribute("d",d),both=(id,d)=>{setD(id+"a",d);setD(id+"b",d)};
const lead=(id,d,x,y)=>{const g=q(id);g.querySelector("path").setAttribute("d",d+"L"+x+" "+y);const c=g.querySelector("circle");c.setAttribute("cx",x);c.setAttribute("cy",y)};
const home=[[715,180],[775,140],[800,205],[655,125]],goal=[[750,262],[785,160],[822,250],[672,215]];
const steps=[["1 TCR sees antigen","2 PD-1 binds PD-L1","3 signal restrained"],["1 antibody binds PD-1","2 inhibition relieved","3 possible release"]];
return function(t,active){
const E=(a,b)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)},w=(n,p=0)=>Math.sin(t*Math.PI*.2*n+p);
const lig=active?1-E(.3,1.7):E(.8,2.6),bind=active?E(.9,2.6):0,inh=active?1-E(2.4,3.6):E(2.8,4.2),act=active?E(3,4.6):0;
const move=active?E(3.5,5.7):0,o=active?E(5.9,6.9):0,rel=active?E(6.3,8.6):0;
const lx=402+68*lig;tr(q("s-pdl"),lx,0);lead("s-ll","M371 425",+(lx-17).toFixed(1),425);
tr(q("s-ab"),524+155*(1-bind),407+w(3)*2*(1-bind));op(q("s-ab"),active?E(.4,1.2):0);op(q("s-la"),active?E(2.4,3):0);
const sx=mix(512,495,inh),sy=mix(232,259,inh);tr(q("s-shp"),sx,sy);lead("s-ls","M546 250",+(sx+15).toFixed(1),+(sy+2).toFixed(1));
op(q("s-inh"),inh);cd.forEach((e,i)=>e.setAttribute("cx",518+80*((t*.4+i/5)%1)));
const signal=Math.max(act,.2*(1-inh));op(sig,.15+.65*signal);
md.forEach((e,i)=>{const u=(t*.2+i/12)%1,p=sig.getPointAtLength(u*sl);e.setAttribute("cx",p.x);e.setAttribute("cy",p.y);op(e,signal*Math.sin(Math.PI*u))});
c28.forEach(e=>op(e,.12+.88*(1-inh)));
const tint=q("s-tint");tint.style.fill=inh>act?"var(--coral)":"var(--mint)";op(tint,.07*Math.abs(inh-act));
home.forEach((h,i)=>{const free=i?1:1-move,x=mix(h[0],goal[i][0],move)+w(2,i)*2*free,y=mix(h[1],goal[i][1],move)+w(3,i)*2*free;
if(i){tr(q("sg"+i),x,y);if(i===1)lead("s-lg","M775 49",+x.toFixed(1),+(y-28).toFixed(1))}
else{tr(q("sg0"),x,y);op(q("sg0"),o>0?0:1);tr(q("sg0c"),x,y+2*o,1-.72*rel);op(q("sg0c"),1-.9*rel)}});
// One continuous bilayer opens into an omega profile; no protein conducts cargo.
let cy="M690 292H810",out="M690 316H810",flat="M690 304H810",ring="";
if(o>0){const r=1+9*o,W=r+9,c=262+2*o,yi=c+Math.sqrt(361-r*r),yo=c+Math.sqrt(784-W*W),m=r+4.5,ym=c+Math.sqrt(552-m*m);
cy="M690 292H"+(750-W-7)+"Q"+(750-W)+" 292 "+(750-W)+" "+yo+"A28 28 0 1 1 "+(750+W)+" "+yo+"Q"+(750+W)+" 292 "+(757+W)+" 292H810";
out="M690 316H"+(741-r)+"Q"+(750-r)+" 316 "+(750-r)+" 305V"+yi+"A19 19 0 1 1 "+(750+r)+" "+yi+"V305Q"+(750+r)+" 316 "+(759+r)+" 316H810";
flat="M690 304H"+(743-W)+"M"+(757+W)+" 304H810";ring="M"+(750-m)+" 303V"+ym+"A23.5 23.5 0 1 1 "+(750+m)+" "+ym+"V303"}
setD("s-of",cy+"V316H690Z");setD("s-ol",o>0?out+"Z":"");setD("s-ot",flat);setD("s-or",ring);both("s-oo",out);both("s-oi",cy);
parts.forEach((e,i)=>{const u=active?cl((t-6.35-i*.035)/1.75):0,a=i*2.4,r=Math.sqrt(i/30)*10,x0=750+Math.cos(a)*r,y0=264+Math.sin(a)*r,nx=750+Math.sin(i*4)*5,tx=704+(i*37)%117,ty=337+(i*53)%102;
let x,y;if(u<.4){const v=u/.4;x=mix(x0,nx,Math.min(1,v*2));y=mix(y0,320,v*v)}else{const v=1-Math.pow(1-(u-.4)/.6,2);x=mix(nx,tx,v);y=mix(320,ty,v)}
tr(e,x+w(3,i)*1.5*u,y+w(2,i)*1.5*u);op(e,active?cl(u*12):0)});
op(q("s-lr"),active?E(6.2,6.9):0);
const n=active?(t<2.6?0:t<5.8?1:2):(t<.8?0:t<3?1:2);
steps[+active].forEach((s,i)=>{const e=q("s-s"+i);e.textContent=s;e.style.fill=i===n?(active?(i===0?"var(--blue)":i===1?"var(--mint)":"var(--amber)"):i===0?"var(--mint)":"var(--coral)"):"var(--mid)"});
const st=q("s-state");st.textContent=inh>.5?"subdued":act>.5?"active":"sensing";st.style.fill=inh>.5?"var(--coral)":"var(--mint)";
return active?(t<2.6?"anti-PD-1 occupies PD-1":t<4.6?"PD-1 inhibition relieved":t<6?"granules traffic to synapse":"exocytosis: possible response"):(t<.8?"TCR engaged with peptide-MHC-I":t<3?"PD-L1 engages PD-1":"PD-1 signal restrains T cell");
}})();`;
  return { body, css, script };
}
