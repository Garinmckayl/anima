import { writeFigure } from "../oncology.mjs";
import { build } from "./scene.mjs";

writeFigure(import.meta.url, build, {
  slug: "paclitaxel-mitosis",
  fig: "Fig 1",
  title: "Paclitaxel · spindle polarity",
  modes: ["Bipolar", "Paclitaxel"],
  question: "What if a cell divides in three directions?",
  caption:
    "Human breast cancer · schematic, not to scale. Paclitaxel can produce extra spindle poles. Some cells regroup the poles before division; this example shows persistent multipolarity. Counts come from the 12 illustrated pairs of sister chromatids, not patient measurements or a full human karyotype.",
  refs: [
    ["Zasadil et al. · Science Translational Medicine (2014)", "https://pubmed.ncbi.nlm.nih.gov/24670687/"],
    ["Scribano et al. · Science Translational Medicine (2021)", "https://pubmed.ncbi.nlm.nih.gov/34516829/"],
  ],
});
