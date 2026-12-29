import { writeFigure } from "../oncology.mjs";
import { build } from "./scene.mjs";

writeFigure(import.meta.url, build, {
  slug: "pd1-blockade",
  fig: "Fig 2",
  title: "Tumor contact · PD-1 blockade",
  modes: ["PD-1 engaged", "Anti-PD-1"],
  question: "How can a tumor quiet a T cell?",
  caption:
    "Human cytotoxic T cell and tumor cell · schematic, not to scale. Anti-PD-1 can relieve an inhibitory signal. Granule release is one possible response in a T cell that already recognizes its target, not a guaranteed treatment outcome.",
  refs: [
    [
      "National Cancer Institute · Immune checkpoint inhibitors",
      "https://www.cancer.gov/about-cancer/treatment/types/immunotherapy/checkpoint-inhibitors",
    ],
    ["Hui et al. · Science (2017)", "https://pubmed.ncbi.nlm.nih.gov/28280247/"],
    ["Pipkin & Lieberman · Current Opinion in Immunology (2007)", "https://pubmed.ncbi.nlm.nih.gov/17433871/"],
  ],
});
