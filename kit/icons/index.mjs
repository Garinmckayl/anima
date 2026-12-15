/**
 * kit/icons/index.mjs
 * The icon registry. Each icon has an id, title, group, search tags and a basis:
 *   structure  outline traced from a Protein Data Bank entry (kit/protein-shapes.mjs, and kit/pdb-shapes.mjs for added ones)
 *   formula    skeletal formula whose molecular formula is tested
 *   schematic  simplified drawing that shows arrangement or function, not real shape
 */
import { pens, standalone } from './core.mjs';
import { MITO_ICONS } from './mitochondria.mjs';
import { PDB_ICONS } from './pdb.mjs';
import { TRANSPORT_ICONS } from './membrane-proteins.mjs';
import { MOLECULE_ICONS } from './molecules.mjs';
import { KIDNEY_ICONS, ALPORT_ICONS } from './kidney.mjs';
import { METABOLIC_ICONS } from './metabolic.mjs';
import { LAB_ICONS } from './lab.mjs';
import { CLINICAL_ICONS } from './clinical.mjs';
import { fit } from './soft.mjs';
import { SOFT_KIDNEY } from './soft-kidney.mjs';
import { SOFT_PROTEINS } from './soft-proteins.mjs';
import { SOFT_STUDIES } from './soft-studies.mjs';
import { SOFT_ORGANS } from './soft-organs.mjs';
import { SOFT_MUSCLE } from './soft-muscle.mjs';
import { SOFT_PHYSIOLOGY } from './soft-physiology.mjs';
import { SOFT_PHYS_SYSTEMS } from './soft-physiology-systems.mjs';
import { SOFT_CORE } from './soft-physiology-core.mjs';
import { SOFT_ADVANCED } from './soft-physiology-advanced.mjs';
import { SOFT_METABOLIC_PHYS } from './soft-physiology-metabolic.mjs';
import { SOFT_BIO_LAB } from './soft-bioenergetics-lab.mjs';
import { SOFT_EXTRA } from './soft-physiology-extra.mjs';
import { SOFT_COURSE_PHYS } from './soft-physiology-course.mjs';
import { SOFT_COURSE_PHYS2 } from './soft-physiology-course2.mjs';
import { SOFT_COURSE_PHYS3 } from './soft-physiology-course3.mjs';
import { SOFT_PEOPLE } from './soft-people.mjs';
import { SOFT_BATCH } from './soft-batch.mjs';
import { SOFT_SKIN } from './soft-skin.mjs';
import { SOFT_DEVICE } from './soft-device.mjs';
import { SOFT_FLUIDS } from './soft-fluids.mjs';
import { SOFT_SCENES } from './soft-scenes.mjs';
import { SOFT_INSTRUMENTS } from './soft-instruments.mjs';
import { HUMANS, HUMAN_TITLES } from './soft-human.mjs';
import { SOFT_ANATOMY } from './soft-anatomy.mjs';
import { SOFT_CELLS } from './soft-cells.mjs';
import { SOFT_SYSTEMS } from './soft-systems.mjs';

const tagsFor = (id) => ['person', 'participant', ...(/woman|girl/.test(id) ? ['female'] : /man|boy/.test(id) ? ['male'] : ['gender-neutral']), ...(/obese/.test(id) ? ['obesity'] : []), ...(/older/.test(id) ? ['elderly', 'aging'] : /teen/.test(id) ? ['adolescent'] : /boy|girl|child/.test(id) ? ['young', 'pediatric'] : ['adult'])];
const PEOPLE_ICONS = Object.keys(HUMANS).map((id) => ({ id, title: HUMAN_TITLES[id], tags: tagsFor(id) }));
const EXTRA_ICONS = [{ id: 'mouse-brown', title: 'Mouse, brown coat', tags: ['animal model'] }, { id: 'rat', title: 'Rat', tags: ['animal model'] }, { id: 'antibody', title: 'Antibody (IgG)', basis: 'schematic', tags: ['immunoglobulin', 'western blot', 'elisa'] }];

const PHYSIOLOGY_ICONS = [
  ['homeostasis-feedback', 'Negative feedback loop (homeostasis)', ['homeostasis', 'feedback', 'set point', 'sensor', 'effector', 'regulation'], 'schematic'],
  ['activation-energy', 'Activation energy diagram (enzyme catalysis)', ['thermodynamics', 'bioenergetics', 'enzyme', 'ea', 'delta g', 'reaction'], 'schematic'],
  ['free-energy-gradient', 'Coupled exergonic and endergonic reactions (ΔG)', ['thermodynamics', 'bioenergetics', 'free energy', 'atp', 'coupling'], 'schematic'],
  ['entropy-diffusion', 'Diffusion down a concentration gradient (entropy)', ['thermodynamics', 'entropy', 'diffusion', 'gradient', 'equilibrium'], 'schematic'],
  ['passive-diffusion', 'Facilitated diffusion through a channel', ['membrane transport', 'channel', 'passive', 'gradient', 'diffusion'], 'schematic'],
  ['active-transport', 'Primary active transport (ATP pump)', ['membrane transport', 'atpase', 'pump', 'uphill', 'atp'], 'schematic'],
  ['endocytosis', 'Receptor-mediated endocytosis', ['membrane transport', 'clathrin', 'vesicle', 'endosome', 'uptake'], 'schematic'],
  ['gpcr-signaling', 'G-protein coupled receptor (7-TM)', ['cell signaling', 'gpcr', 'g protein', 'receptor', 'transmembrane'], 'schematic'],
  ['dna-transcription', 'DNA transcription (RNA polymerase)', ['molecular biology', 'dna', 'mrna', 'rna polymerase', 'gene expression'], 'schematic'],
  ['ribosome-translation', 'Ribosome translation (protein synthesis)', ['molecular biology', 'ribosome', 'mrna', 'trna', 'polypeptide'], 'schematic'],
  ['mitosis-cycle', 'Cell cycle (G₁, S, G₂, M)', ['cell biology', 'mitosis', 'proliferation', 'cell division'], 'schematic'],
  ['heart-chambers', 'Heart cross-section (four chambers)', ['cardiovascular', 'atrium', 'ventricle', 'valve', 'circulation'], 'drawing'],
  ['cardiac-conduction', 'Cardiac conduction system (SA/AV & Purkinje)', ['cardiovascular', 'pacemaker', 'sa node', 'av node', 'purkinje', 'bundle of his'], 'drawing'],
  ['cardiac-action-potential', 'Cardiac action potential (plateau phase)', ['cardiovascular', 'myocyte', 'plateau', 'calcium', 'repolarization'], 'schematic'],
  ['ecg-waveform', 'ECG waveform (P-QRS-T)', ['cardiovascular', 'electrocardiogram', 'ekg', 'cardiac cycle'], 'schematic'],
  ['frank-starling', 'Frank–Starling curve (cardiac output)', ['cardiovascular', 'preload', 'stroke volume', 'inotropy', 'edv'], 'schematic'],
  ['pressure-volume-loop', 'Cardiac pressure–volume loop', ['cardiovascular', 'lv', 'stroke work', 'cardiac cycle', 'espvr'], 'schematic'],
  ['cardiac-cycle-wiggers', 'Cardiac cycle (Wiggers diagram)', ['cardiovascular', 'aortic pressure', 'lv pressure', 'ecg', 'systole', 'diastole'], 'schematic'],
  ['starling-capillary-forces', 'Starling capillary forces (filtration vs. reabsorption)', ['cardiovascular', 'microcirculation', 'hydrostatic', 'oncotic', 'edema'], 'schematic'],
  ['baroreceptor-reflex', 'Baroreceptor reflex (aortic arch)', ['cardiovascular', 'blood pressure', 'homeostasis', 'medulla', 'autonomic'], 'drawing'],
  ['alveolus', 'Pulmonary alveolus and capillaries', ['respiratory', 'gas exchange', 'lungs', 'oxygen', 'co2'], 'drawing'],
  ['ventilatory-mechanics', 'Diaphragm and breathing mechanics', ['respiratory', 'ventilation', 'diaphragm', 'inspiration', 'boyles law'], 'drawing'],
  ['spirometry', 'Lung volumes (spirometry trace)', ['respiratory', 'tidal volume', 'vital capacity', 'irv', 'erv', 'rv'], 'schematic'],
  ['oxyhemoglobin-curve', 'Oxyhemoglobin dissociation curve', ['respiratory', 'hemoglobin', 'oxygen', 'bohr effect', 'p50'], 'schematic'],
  ['capillary-bed', 'Capillary bed', ['microcirculation', 'arteriole', 'venule', 'gas exchange', 'vascular'], 'drawing'],
  ['synapse', 'Chemical synapse', ['neurophysiology', 'neurotransmitter', 'vesicle', 'receptor', 'cleft'], 'drawing'],
  ['action-potential', 'Action potential waveform', ['neurophysiology', 'depolarization', 'repolarization', 'threshold', 'membrane potential'], 'schematic'],
  ['spinal-cord', 'Spinal cord cross-section', ['neurophysiology', 'gray matter', 'white matter', 'reflex arc', 'dorsal root'], 'drawing'],
  ['reflex-arc', 'Spinal reflex arc', ['neurophysiology', 'sensory', 'motor', 'interneuron', 'afferent', 'efferent'], 'schematic'],
  ['autonomic-pathway', 'Autonomic two-neuron pathway', ['autonomic', 'sympathetic', 'parasympathetic', 'ganglion', 'preganglionic'], 'schematic'],
  ['sympathetic-vs-parasympathetic', 'Sympathetic vs. parasympathetic balance', ['autonomic', 'fight or flight', 'rest and digest', 'ans'], 'schematic'],
  ['outer-middle-inner-ear', 'Ear anatomy (tympanic membrane, ossicles & cochlea)', ['sensory', 'auditory', 'hearing', 'ossicles', 'eardrum', 'cochlea'], 'drawing'],
  ['olfactory-epithelium', 'Olfactory bulb and sensory neurons', ['sensory', 'smell', 'olfaction', 'odorant', 'cribriform'], 'drawing'],
  ['photoreceptors', 'Retinal rod and cone photoreceptors', ['sensory', 'vision', 'retina', 'rod', 'cone', 'opsins'], 'drawing'],
  ['pacinian-corpuscle', 'Pacinian corpuscle (mechanoreceptor)', ['sensory', 'touch', 'pressure', 'somatosensory', 'skin'], 'drawing'],
  ['countercurrent-multiplier', 'Loop of Henle countercurrent multiplier', ['renal', 'kidney', 'osmolarity', 'urine concentration', 'medulla'], 'schematic'],
  ['juxtaglomerular-apparatus', 'Juxtaglomerular apparatus (JGA)', ['renal', 'macula densa', 'renin', 'afferent arteriole', 'gfr'], 'drawing'],
  ['nephron-transport', 'Nephron transport (filtration, reabsorption, secretion)', ['renal', 'kidney', 'urine formation', 'tubule', 'clearance'], 'schematic'],
  ['raas-axis', 'Renin–angiotensin–aldosterone system (RAAS)', ['renal', 'endocrine', 'blood pressure', 'angiotensin', 'aldosterone', 'renin'], 'schematic'],
  ['acid-base-buffer', 'Bicarbonate acid–base buffer balance', ['acid-base', 'ph', 'bicarbonate', 'co2', 'respiratory', 'renal'], 'schematic'],
  ['intestinal-villi', 'Intestinal villi', ['digestive', 'absorption', 'enterocyte', 'lacteal', 'gi'], 'drawing'],
  ['colon', 'Large intestine (colon)', ['digestive', 'haustra', 'cecum', 'appendix', 'gi', 'microbiome'], 'drawing'],
  ['pancreatic-acinus', 'Pancreatic acinus (exocrine secretion)', ['digestive', 'exocrine', 'zymogen', 'enzymes', 'pancreas'], 'drawing'],
  ['pituitary', 'Pituitary gland (anterior & posterior lobes)', ['endocrine', 'adenohypophysis', 'neurohypophysis', 'hormone', 'hpa axis'], 'drawing'],
  ['endocrine-signaling', 'Endocrine hormone signaling', ['endocrine', 'hormone', 'bloodstream', 'receptor', 'target cell'], 'schematic'],
  ['enzyme-catalysis', 'Enzyme–substrate catalysis', ['bioenergetics', 'metabolism', 'active site', 'activation energy', 'reaction'], 'schematic'],
  ['atp-hydrolysis', 'ATP hydrolysis (ATP to ADP + Pi)', ['bioenergetics', 'thermodynamics', 'energy', 'phosphate', 'metabolism'], 'schematic'],
  ['glycogen-granule', 'Glycogen granule (branched polymer)', ['metabolism', 'bioenergetics', 'glucose', 'muscle', 'liver', 'storage'], 'drawing'],
  ['glycolysis', 'Glycolysis (glucose to pyruvate)', ['metabolism', 'bioenergetics', 'atp', 'nadh', 'glucose', 'pyruvate'], 'schematic'],
  ['beta-oxidation', 'Fatty acid β-oxidation', ['metabolism', 'bioenergetics', 'lipids', 'acetyl-coa', 'mitochondria'], 'schematic'],
  ['glut4-translocation', 'GLUT4 translocation (glucose uptake)', ['metabolism', 'insulin', 'skeletal muscle', 'exercise', 'glucose'], 'schematic'],
  ['vo2-max-curve', 'VO₂max curve (graded exercise)', ['exercise', 'aerobic', 'oxygen uptake', 'fitness', 'plateau'], 'schematic'],
  ['lactate-threshold', 'Blood lactate curve (lactate threshold)', ['exercise', 'lactate', 'anaerobic', 'training', 'threshold'], 'schematic'],
  ['substrate-crossover', 'Substrate crossover (fat vs. carbohydrate)', ['exercise', 'metabolism', 'fat oxidation', 'carbohydrate', 'intensity'], 'schematic'],
  ['energy-systems', 'ATP–PCr, glycolytic & oxidative systems', ['exercise', 'bioenergetics', 'pcr', 'glycolysis', 'oxidative'], 'schematic'],
  ['ovarian-cycle', 'Ovarian cycle (follicle to corpus luteum)', ['reproductive', 'ovulation', 'follicle', 'corpus luteum', 'oocyte'], 'drawing'],
  ['hormone-cycle-plot', 'Menstrual hormone cycle (LH, E₂, P₄)', ['reproductive', 'endocrine', 'lh surge', 'estrogen', 'progesterone'], 'schematic'],
  ['fertilization', 'Fertilization (sperm and oocyte)', ['reproductive', 'sperm', 'oocyte', 'zona pellucida', 'conception'], 'drawing'],
  ['placenta-exchange', 'Placental maternal–fetal exchange', ['reproductive', 'placenta', 'chorionic villi', 'fetal circulation'], 'drawing'],
  ['calcium-homeostasis', 'Calcium homeostasis (PTH vs. calcitonin)', ['endocrine', 'calcium', 'pth', 'calcitonin', 'bone', 'kidney'], 'schematic'],
  ['taste-bud', 'Taste bud (gustatory receptors)', ['sensory', 'gustation', 'taste', 'tongue', 'chemoreceptor'], 'drawing'],
  ['arterial-plaque', 'Atherosclerosis (arterial plaque)', ['cardiovascular', 'pathology', 'plaque', 'cholesterol', 'stenosis'], 'drawing'],
  ['vesicle-exocytosis', 'Vesicle exocytosis (secretion)', ['cell transport', 'membrane', 'secretion', 'vesicle', 'fusion'], 'schematic'],
  ['lymphocyte', 'Lymphocyte (T cell / B cell)', ['immune', 'adaptive immunity', 'leukocyte', 'receptor'], 'drawing'],
  ['antigen-presentation', 'Antigen presentation (APC to T cell)', ['immune', 'mhc', 'tcr', 'adaptive immunity', 'synapse'], 'schematic'],
  ['platelet', 'Activated platelets and fibrin clot', ['hemostasis', 'coagulation', 'clotting', 'blood', 'fibrin'], 'drawing'],
  ['bone-remodeling', 'Compact bone osteon (Haversian system)', ['skeletal', 'bone', 'osteocyte', 'lamellae', 'histology'], 'drawing'],
  ['synovial-joint', 'Synovial joint cutaway', ['musculoskeletal', 'cartilage', 'synovial fluid', 'capsule', 'articulation'], 'drawing'],
  ['bone-cells', 'Osteoblast vs. osteoclast (bone remodeling)', ['skeletal', 'bone', 'osteoblast', 'osteoclast', 'resorption', 'calcium'], 'drawing'],
  ['osmosis-tonicity', 'Osmosis and tonicity (hypotonic, isotonic, hypertonic RBCs)', ['osmosis', 'tonicity', 'hypotonic', 'isotonic', 'hypertonic', 'lysis', 'crenation'], 'schematic'],
  ['resting-membrane-potential', 'Resting membrane potential (−70 mV)', ['membrane potential', 'na-k-atpase', 'potassium leak', 'electrochemical gradient', 'neurophysiology'], 'schematic'],
  ['secondary-active-transport', 'Secondary active transport (symport & antiport)', ['membrane transport', 'cotransport', 'symport', 'antiport', 'sglt', 'sodium gradient'], 'schematic'],
  ['cell-junctions', 'Epithelial cell junctions (tight, desmosome, gap)', ['epithelium', 'tight junction', 'desmosome', 'gap junction', 'connexon', 'cell biology'], 'drawing'],
  ['cross-bridge-cycle', 'Myosin–actin cross-bridge cycle', ['muscle', 'contraction', 'myosin', 'actin', 'power stroke', 'atp', 'sarcomere'], 'schematic'],
  ['length-tension-curve', 'Sarcomere length–tension relationship', ['muscle', 'sarcomere', 'tension', 'overlap', 'force', 'gordon huxley'], 'schematic'],
  ['saltatory-conduction', 'Saltatory conduction (myelinated axon)', ['neurophysiology', 'myelin', 'schwann cell', 'node of ranvier', 'action potential'], 'schematic'],
  ['synaptic-summation', 'Synaptic summation (EPSP, IPSP & threshold)', ['neurophysiology', 'epsp', 'ipsp', 'summation', 'threshold', 'graded potential'], 'schematic'],
  ['brain-lobes', 'Cerebral cortex functional lobes', ['neuroanatomy', 'frontal', 'parietal', 'occipital', 'temporal', 'cerebellum', 'brainstem'], 'drawing'],
  ['hpa-axis', 'Hypothalamic–pituitary–adrenal (HPA) stress axis', ['endocrine', 'stress', 'crh', 'acth', 'cortisol', 'negative feedback'], 'schematic'],
  ['glucose-homeostasis', 'Blood glucose homeostasis (insulin vs. glucagon)', ['endocrine', 'metabolism', 'insulin', 'glucagon', 'pancreas', 'liver', 'negative feedback'], 'schematic'],
  ['steroid-vs-peptide-hormone', 'Peptide vs. steroid hormone signaling', ['endocrine', 'hormone', 'camp', 'second messenger', 'nuclear receptor', 'transcription'], 'schematic'],
  ['venous-valve', 'Skeletal muscle pump and venous valve', ['cardiovascular', 'vein', 'valve', 'venous return', 'muscle pump', 'circulation'], 'drawing'],
  ['respiratory-membrane', 'Blood–air respiratory membrane (gas diffusion)', ['respiratory', 'alveolus', 'capillary', 'diffusion', 'surfactant', 'oxygen', 'co2'], 'drawing'],
  ['co2-transport-rbc', 'CO₂ transport in red blood cells (chloride shift)', ['respiratory', 'bicarbonate', 'carbonic anhydrase', 'chloride shift', 'band 3', 'hemoglobin'], 'schematic'],
  ['leukocyte-diapedesis', 'Leukocyte extravasation (rolling, adhesion, diapedesis)', ['immune', 'inflammation', 'neutrophil', 'diapedesis', 'extravasation', 'endothelium'], 'schematic'],
  ['hepatic-lobule', 'Hepatic lobule (central vein, sinusoids & portal triads)', ['digestive', 'liver', 'hepatic', 'portal triad', 'sinusoid', 'histology'], 'drawing'],
  ['biliary-tree', 'Biliary tree (liver, gallbladder, bile ducts & duodenum)', ['digestive', 'gallbladder', 'bile', 'pancreas', 'duodenum', 'gi'], 'drawing'],
  ['gastric-parietal-cell', 'Gastric parietal cell (HCl secretion & alkaline tide)', ['digestive', 'stomach', 'hcl', 'proton pump', 'carbonic anhydrase', 'gi'], 'schematic'],
  ['lipid-absorption-chylomicron', 'Intestinal lipid absorption (micelle to chylomicron & lacteal)', ['digestive', 'lipids', 'chylomicron', 'micelle', 'enterocyte', 'lacteal'], 'schematic'],
  ['blood-types-abo', 'ABO blood groups (antigens and antibodies)', ['hematology', 'blood type', 'abo', 'antigen', 'antibody', 'transfusion'], 'schematic'],
  ['adaptive-immune-response', 'Adaptive immune response (humoral vs. cell-mediated)', ['immune', 'helper t cell', 'b cell', 'cytotoxic t cell', 'antibodies'], 'schematic'],
  ['nephron-hormone-targets', 'Nephron hormone targets (ANP, PTH, aldosterone, ADH)', ['renal', 'nephron', 'adh', 'aldosterone', 'pth', 'anp', 'endocrine'], 'schematic'],
  ['vestibular-system', 'Vestibular balance system (semicircular canals & otoliths)', ['sensory', 'balance', 'equilibrium', 'semicircular canals', 'utricle', 'saccule'], 'drawing'],
  ['retinal-circuit', 'Retinal neural circuit (ganglion, bipolar, rods & cones)', ['sensory', 'vision', 'retina', 'photoreceptor', 'optic nerve', 'rpe'], 'schematic'],
  ['motor-unit-recruitment', 'Motor unit recruitment (Henneman size principle)', ['muscle', 'exercise', 'motor unit', 'type i', 'type ii', 'size principle', 'force'], 'schematic'],
  ['cytoskeleton', 'Cytoskeleton filaments (actin, intermediate, microtubule)', ['cell biology', 'actin', 'microtubule', 'intermediate filament', 'cytoskeleton'], 'drawing'],
  ['lysosome-autophagy', 'Lysosome and autophagy (autophagosome fusion & recycling)', ['cell biology', 'lysosome', 'autophagy', 'organelle', 'degradation', 'recycling'], 'schematic'],
  ['spermatogenesis', 'Spermatogenesis (diploid 2n to haploid sperm n)', ['reproductive', 'meiosis', 'sperm', 'spermatogonium', 'testis'], 'schematic'],
  ['twitch-summation-tetanus', 'Muscle twitch, wave summation, unfused and fused tetanus', ['muscle', 'twitch', 'summation', 'tetanus', 'tension', 'frequency'], 'schematic'],
  ['graded-vs-action-potential', 'Graded potential (decremental) vs. action potential (all-or-none)', ['neurophysiology', 'graded potential', 'action potential', 'membrane', 'conduction'], 'schematic'],
  ['sensory-adaptation', 'Sensory adaptation (tonic vs. phasic receptors)', ['sensory', 'adaptation', 'tonic', 'phasic', 'mechanoreceptor', 'firing rate'], 'schematic'],
  ['autonomic-receptors', 'Autonomic receptors (nicotinic, muscarinic, α/β adrenergic)', ['autonomic', 'sympathetic', 'parasympathetic', 'acetylcholine', 'norepinephrine', 'receptors'], 'schematic'],
  ['hematopoiesis', 'Hematopoiesis (myeloid and lymphoid blood cell lineages)', ['hematology', 'stem cell', 'bone marrow', 'myeloid', 'lymphoid', 'blood'], 'schematic'],
  ['poiseuille-vasoconstriction', 'Poiseuille’s law (vasoconstriction vs. vasodilation flow)', ['cardiovascular', 'hemodynamics', 'poiseuille', 'resistance', 'vasoconstriction', 'vasodilation'], 'schematic'],
  ['vq-matching', 'Pulmonary V/Q matching and hypoxic vasoconstriction', ['respiratory', 'ventilation', 'perfusion', 'shunt', 'hypoxia', 'lungs'], 'schematic'],
  ['chemoreceptor-breathing', 'Chemoreceptor control of ventilation (PCO₂/H⁺ feedback)', ['respiratory', 'chemoreceptor', 'medulla', 'carotid body', 'co2', 'ventilation'], 'schematic'],
  ['peristalsis-segmentation', 'GI motility (peristalsis vs. segmentation)', ['digestive', 'motility', 'peristalsis', 'segmentation', 'intestine', 'smooth muscle'], 'schematic'],
  ['fed-vs-fasting-metabolism', 'Fed (absorptive) vs. fasting (post-absorptive) metabolism', ['metabolism', 'insulin', 'glucagon', 'absorptive', 'fasting', 'ketogenesis'], 'schematic'],
  ['hpt-axis', 'Hypothalamic–pituitary–thyroid (HPT) axis', ['endocrine', 'thyroid', 'trh', 'tsh', 't3', 't4', 'negative feedback'], 'schematic'],
  ['oxytocin-positive-feedback', 'Oxytocin positive feedback loop (parturition)', ['endocrine', 'reproductive', 'positive feedback', 'oxytocin', 'labor', 'ferguson reflex'], 'schematic'],
  ['primary-vs-secondary-immune', 'Primary vs. secondary immune response (IgM/IgG memory)', ['immune', 'antibody', 'igg', 'igm', 'memory', 'vaccination'], 'schematic'],
  ['complement-mac', 'Complement opsonization and Membrane Attack Complex (MAC)', ['immune', 'innate immunity', 'complement', 'c3b', 'mac', 'lysis'], 'schematic'],
].map(([id, title, tags, basis]) => ({ id, title, tags, basis }));

const HYDRATION_ICONS = [
  ['skin-dark', 'Skin cross-section, dark skin', ['melanin', 'epidermis', 'skin tone']], ['skin-hydrated', 'Skin, well hydrated', ['tissue water', 'dermis']], ['skin-dehydrated', 'Skin, dehydrated', ['tissue water', 'dermis', 'hypohydration']],
  ['melanin-low', 'Epidermis with little melanin', ['melanocyte', 'skin tone']], ['melanin-high', 'Epidermis with more melanin', ['melanocyte', 'skin tone']], ['capillaries', 'Skin capillary loops', ['microcirculation', 'papillary dermis']], ['light-wavelengths', 'Light of different colours reaching different depths in skin', ['optical', 'led', 'penetration']],
  ['wearable-outer', 'Wearable sensor band, outer side', ['device', 'screenless', 'band']], ['wearable-exploded', 'Wearable sensor, parts pulled apart', ['device', 'circuit board', 'battery']], ['phone-app', 'Phone app', ['device', 'data']], ['wearable-sync', 'Wearable sending data to a phone', ['device', 'wireless']], ['wearable-body-sites', 'Sensor sites on the body', ['device', 'wrist', 'arm', 'thigh']],
  ['fluid-shift-dehydration', 'Water leaving cells during dehydration', ['osmosis', 'fluid shift', 'interstitial']], ['fluid-shift-rehydration', 'Water returning to cells after drinking', ['osmosis', 'fluid shift', 'interstitial']], ['cell-hydrated', 'Cell, normal volume', ['cell volume']], ['cell-shrunken', 'Cell losing water', ['hypertonic', 'cell volume']], ['cell-swollen', 'Cell taking up water', ['hypotonic', 'cell volume']],
  ['plasma-volume-normal', 'Normal plasma volume', ['blood', 'hematocrit']], ['plasma-volume-low', 'Low plasma volume', ['blood', 'hematocrit', 'dehydration']], ['vasopressin-axis', 'Vasopressin from the pituitary acting on the kidney', ['copeptin', 'adh', 'thirst']],
  ['drinking', 'Drinking water', ['hydration', 'rehydration']], ['weigh-in', 'Person on a scale', ['body mass', 'weight']], ['iv-infusion-lying', 'IV infusion while lying down', ['infusion', 'saline', 'wearable']], ['sleeping', 'Sleeping with a wearable', ['overnight', 'wearable']], ['sauna-wearable', 'Infrared sauna, head and arms out, wearable on the wrist', ['heat', 'sweat', 'wearable', 'infrared', 'ir sauna']],
].map(([id, title, tags]) => ({ id, title, tags, basis: 'schematic' }));

// Organs, cells and body systems drawn in the soft style. An entry shows up once its module draws it.
const listed = (drawn, rows) => rows.filter(([id]) => id in drawn).map(([id, title, tags]) => ({ id, title, tags, basis: 'drawing' }));
const ANATOMY_ICONS = listed(SOFT_ANATOMY, [
  ['stomach', 'Stomach', ['organ', 'digestion', 'gastric']], ['intestines', 'Small and large intestine', ['organ', 'gut', 'colon', 'digestion']],
  ['bladder', 'Urinary bladder', ['organ', 'urine', 'renal']], ['spleen', 'Spleen', ['organ', 'immune', 'blood']],
  ['thyroid', 'Thyroid gland', ['organ', 'endocrine', 'larynx']], ['adrenal-gland', 'Adrenal gland on the kidney', ['organ', 'endocrine', 'cortisol', 'aldosterone']],
  ['bone', 'Long bone, cut open', ['organ', 'skeleton', 'marrow', 'cortical', 'trabecular']], ['skeleton', 'Human skeleton', ['skeleton', 'bone', 'anatomy']],
  ['lymph-node', 'Lymph node', ['organ', 'immune', 'lymphatic']], ['hypothalamus-pituitary', 'Hypothalamus and pituitary gland', ['organ', 'brain', 'endocrine', 'vasopressin']],
]);
const CELL_ICONS = listed(SOFT_CELLS, [
  ['neutrophil', 'Neutrophil', ['cell', 'immune', 'white blood cell', 'granulocyte']], ['macrophage', 'Macrophage', ['cell', 'immune', 'phagocyte']],
  ['t-cell', 'T cell', ['cell', 'immune', 'lymphocyte']], ['b-cell', 'B cell', ['cell', 'immune', 'lymphocyte', 'antibody']],
  ['platelets', 'Platelets, resting and activated', ['cell', 'blood', 'clotting', 'thrombocyte']], ['neuron', 'Neuron', ['cell', 'nerve', 'axon', 'dendrite']],
  ['hepatocyte', 'Hepatocyte', ['cell', 'liver']], ['sweat-gland-cells', 'Sweat gland secretory cells', ['cell', 'sweat', 'eccrine', 'secretion']],
]);
const SYSTEM_ICONS = listed(SOFT_SYSTEMS, [
  ['thermoregulation', 'Thermoregulation: brain, skin blood flow and sweating', ['heat', 'temperature', 'hypothalamus', 'sweat', 'vasodilation']],
  ['sweat-gland', 'Eccrine sweat gland in skin', ['sweat', 'skin', 'eccrine', 'gland']], ['circulation', 'Whole-body circulation', ['heart', 'blood', 'artery', 'vein', 'cardiovascular']],
  ['water-balance', 'Body water balance: intake, compartments and losses', ['hydration', 'fluid', 'plasma', 'interstitial', 'intracellular']],
  ['renal-water-handling', 'How the body handles water through the kidney', ['kidney', 'vasopressin', 'urine', 'thirst', 'hydration']],
]);

export const ICON_GROUPS = [
  ['people', 'People', PEOPLE_ICONS],
  ['mitochondria', 'Mitochondria', MITO_ICONS], ['molecules', 'Ions and molecules', MOLECULE_ICONS], ['kidney', 'Kidney', KIDNEY_ICONS], ['proteostasis', 'Alport and protein folding', ALPORT_ICONS],
  ['metabolic', 'Muscle, organs and diet', METABOLIC_ICONS], ['organs', 'Organs', ANATOMY_ICONS], ['cells', 'Cells', CELL_ICONS], ['systems', 'Body systems', SYSTEM_ICONS], ['physiology', 'Human physiology (cardio, respiratory, neuro, GI, endocrine)', PHYSIOLOGY_ICONS], ['lab', 'Lab methods and data', [...LAB_ICONS, ...EXTRA_ICONS]], ['clinical', 'Human studies and hydration', [...CLINICAL_ICONS, ...HYDRATION_ICONS]],
  ...(PDB_ICONS.length ? [['pdb', 'Proteins from the Protein Data Bank', PDB_ICONS]] : []),
];
const schematic = new Set(TRANSPORT_ICONS.map((i) => i.id).concat('ucp1', 'mcu', 'pyruvate-carrier', 'nnt', 'cpt1', 'kim-1'));
const seen = new Map();
for (const [group, , list] of ICON_GROUPS) for (const it of list) if (!seen.has(it.id)) seen.set(it.id, { basis: schematic.has(it.id) ? 'schematic' : 'drawing', ...it, group });
// Softly shaded drawings take the place of the flat ones with the same id.
// Internal tier: exact drawings kept in /private, which git ignores. They replace the generic drawings only when
// ICON_TIER=internal, so an ordinary build never contains them.
export const ICON_TIER = globalThis.process?.env?.ICON_TIER === 'internal' ? 'internal' : 'public';
const PRIVATE = ICON_TIER === 'internal' ? await import('../../private/icons/index.mjs').catch(() => { throw new Error('ICON_TIER=internal needs private/icons/index.mjs, which is not in this copy. Unset ICON_TIER to build the public icons.'); }) : { PRIVATE_ICONS: {}, PRIVATE_META: {}, PRIVATE_NEW: [] };
// Internal-only icons join the group of the icon they are like.
for (const { like, ...e } of PRIVATE.PRIVATE_NEW ?? []) seen.set(e.id, { basis: 'drawing', group: seen.get(like).group, ...e });
for (const [id, build] of Object.entries({ ...SOFT_KIDNEY, ...SOFT_PROTEINS, ...SOFT_STUDIES, ...SOFT_ORGANS, ...SOFT_MUSCLE, ...SOFT_PHYSIOLOGY, ...SOFT_PHYS_SYSTEMS, ...SOFT_CORE, ...SOFT_ADVANCED, ...SOFT_METABOLIC_PHYS, ...SOFT_BIO_LAB, ...SOFT_EXTRA, ...SOFT_COURSE_PHYS, ...SOFT_COURSE_PHYS2, ...SOFT_COURSE_PHYS3, ...SOFT_PEOPLE, ...SOFT_BATCH, ...SOFT_SKIN, ...SOFT_DEVICE, ...SOFT_FLUIDS, ...SOFT_SCENES, ...SOFT_INSTRUMENTS, ...HUMANS, ...SOFT_ANATOMY, ...SOFT_CELLS, ...SOFT_SYSTEMS, ...PRIVATE.PRIVATE_ICONS })) {
  const it = seen.get(id); if (!it) throw new Error(`soft icon "${id}" has no entry in the icon lists`);
  const made = {}; it.soft = true;
  it.draw = ({ T, theme }) => (made[theme] ??= fit(build({ line: T.line, halo: T.page })));
}
for (const [id, meta] of Object.entries(PRIVATE.PRIVATE_META)) Object.assign(seen.get(id), meta);
export const ICONS = [...seen.values()];

const render = (it, theme) => { const c = pens(theme); return c.finish(it.draw(c)); };

/** Draw one icon for use inside a larger figure. Returns the same { svg, anchors } shape as every other builder. */
export function icon(id, { x = 0, y = 0, size = 120, theme = 'light' } = {}) {
  const it = seen.get(id);
  if (!it) throw new Error(`unknown icon "${id}"`);
  const at = (u, v) => ({ x: x + u * size, y: y + v * size });
  return { svg: `<g class="icon" data-icon="${id}" transform="translate(${x} ${y}) scale(${size / 120})">${render(it, theme)}</g>`, anchors: { center: at(0.5, 0.5), top: at(0.5, 0), bottom: at(0.5, 1), left: at(0, 0.5), right: at(1, 0.5) } };
}
/** One icon as a complete SVG file. */
export function iconSvg(id, { theme = 'light', size = 480 } = {}) {
  const it = seen.get(id);
  if (!it) throw new Error(`unknown icon "${id}"`);
  return standalone(render(it, theme), { title: it.title + (it.basis === 'schematic' ? ' (schematic)' : ''), size, box: [-4, -4, 128, 128] });
}
