/**
 * NOXORA BIO — Research Assistant JavaScript
 * Evidence-Grounded Intelligence for Biomedical Research
 * =====================================================
 * This file handles all interactive functionality:
 * - Canvas particle animation (hero background)
 * - Navigation (scroll, active state, hamburger)
 * - Chat interface (messages, typing indicator, responses)
 * - Evidence panel updates
 * - Compound explorer (search, cards, detail panel, molecule viz)
 * - Modal system
 * - Toast notifications
 * - Scroll reveal animations
 *
 * ARCHITECTURE NOTE:
 * Demo responses are stored in `DEMO_RESPONSES` and `COMPOUNDS`.
 * Replace the `simulateApiCall()` function with real API calls
 * to connect to PubMed, ChEMBL, or your backend.
 */

'use strict';

// ============================================================
// DEMO DATA — Replace with real API responses in production
// ============================================================

const DEMO_RESPONSES = [
  {
    keywords: ['metformin', 'cancer'],
    synthesis: `Metformin (1,1-dimethylbiguanide), a first-line type 2 diabetes medication, has demonstrated <strong>anti-tumorigenic properties</strong> across multiple preclinical and epidemiological studies. The primary proposed mechanisms include activation of AMP-activated protein kinase (AMPK), resulting in inhibition of the mTORC1 signaling pathway — a key regulator of cell growth and proliferation.

<br/><br/>Epidemiological studies suggest that diabetic patients on metformin may have reduced cancer incidence compared to those on other antidiabetic therapies. However, translation to clinical oncology remains an active area of investigation, with results from prospective randomized trials showing mixed outcomes across cancer types.`,
    evidenceLevel: 'moderate',
    evidenceNote: 'Preclinical evidence is substantial; clinical translation requires further validation in prospective trials.',
    evidence: [
      {
        source: 'pubmed',
        title: 'Metformin and AMPK activation suppress mTOR signaling in cancer cell lines',
        year: '2023',
        id: 'PMID:37845123',
        excerpt: 'AMPK-mediated phosphorylation of TSC2 by metformin leads to mTOR inhibition and reduced protein synthesis in multiple tumor cell lines...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'pubmed',
        title: 'Epidemiological evidence for metformin and cancer risk reduction in type 2 diabetes cohorts',
        year: '2022',
        id: 'PMID:36521447',
        excerpt: 'Meta-analysis of 47 studies (n=1.2M) found 20-30% reduced incidence of colorectal and hepatocellular cancers in metformin users...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'chembl',
        title: 'Metformin (CHEMBL1431) — Pharmacological Activity Data',
        year: '2024',
        id: 'CHEMBL1431',
        excerpt: 'Anti-proliferative IC50 values in the range of 1–10 mM observed across breast, colorectal, and pancreatic cancer cell lines...',
        url: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL1431/'
      }
    ],
    sources: [
      { title: 'Metformin and cancer: From the old medicine cabinet to cutting-edge research', type: 'Review Article', year: '2023', id: 'PMID:37845123', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
      { title: 'ChEMBL: Metformin compound data', type: 'Database Entry', year: '2024', id: 'CHEMBL1431', url: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL1431/' },
      { title: 'Meta-analysis of metformin use and cancer outcomes', type: 'Meta-Analysis', year: '2022', id: 'PMID:36521447', url: 'https://pubmed.ncbi.nlm.nih.gov/' }
    ],
    keywords_list: ['Metformin', 'AMPK', 'mTOR', 'Cancer Prevention', 'Biguanide', 'Tumor Suppression'],
    paperCount: 3
  },
  {
    keywords: ['aspirin', 'properties'],
    synthesis: `Aspirin (acetylsalicylic acid, ASA) is one of the most extensively studied pharmaceutical compounds in history. Its primary mechanism involves <strong>irreversible inhibition of cyclooxygenase (COX-1 and COX-2) enzymes</strong>, thereby reducing prostaglandin and thromboxane biosynthesis.

<br/><br/>Well-established clinical applications include antiplatelet therapy for cardiovascular disease prevention, anti-inflammatory and analgesic effects, and antipyresis. Emerging research suggests potential roles in colorectal cancer chemoprevention, though the benefit-risk profile for cancer prevention remains under investigation given GI bleeding risks.`,
    evidenceLevel: 'strong',
    evidenceNote: 'Extensive RCT and mechanistic evidence supports primary applications; cancer prevention applications have emerging but incomplete evidence.',
    evidence: [
      {
        source: 'pubmed',
        title: 'COX inhibition mechanisms of aspirin: structural and biochemical insights',
        year: '2021',
        id: 'PMID:34122867',
        excerpt: 'Crystallographic analysis confirms aspirin acetylates Ser530 of COX-1 and Ser516 of COX-2, producing irreversible enzyme inactivation distinct from other NSAIDs...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'chembl',
        title: 'Aspirin (CHEMBL25) — Target and Activity Data',
        year: '2024',
        id: 'CHEMBL25',
        excerpt: 'Primary targets: PTGS1 (COX-1, IC50 ~10 nM), PTGS2 (COX-2). Secondary targets include platelet aggregation pathways via TXA2 reduction...',
        url: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL25/'
      },
      {
        source: 'review',
        title: 'Aspirin in colorectal cancer prevention: Evidence from large cohort studies',
        year: '2023',
        id: 'PMID:37201455',
        excerpt: 'Regular aspirin use (>2 years) associated with 15-40% reduced colorectal cancer risk in multiple prospective cohort studies...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      }
    ],
    sources: [
      { title: 'Aspirin pharmacology and clinical applications', type: 'Review Article', year: '2022', id: 'PMID:35412233', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
      { title: 'ChEMBL: Aspirin compound data (CHEMBL25)', type: 'Database Entry', year: '2024', id: 'CHEMBL25', url: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL25/' },
      { title: 'U.S. Preventive Services Task Force: Aspirin Recommendations', type: 'Clinical Guideline', year: '2022', id: 'DEMO-GUIDELINE-001', url: null }
    ],
    keywords_list: ['Aspirin', 'COX Inhibition', 'Antiplatelet', 'Prostaglandin', 'NSAID', 'Chemoprevention'],
    paperCount: 3
  },
  {
    keywords: ["alzheimer", "alzheimer's"],
    synthesis: `Alzheimer's disease (AD) is a progressive neurodegenerative disorder and the leading cause of dementia globally. Current research focuses on several intersecting pathological mechanisms: <strong>amyloid-beta (Aβ) plaque accumulation</strong>, <strong>tau protein hyperphosphorylation and neurofibrillary tangles</strong>, neuroinflammation, synaptic dysfunction, and mitochondrial impairment.

<br/><br/>Recent FDA approvals of anti-amyloid immunotherapies (lecanemab, donanemab) represent the first disease-modifying treatments, though their clinical benefit remains under evaluation. APOE4 genotype represents the strongest known genetic risk factor for late-onset AD. Emerging research increasingly highlights the role of neuroinflammation and microglial activation in disease progression.`,
    evidenceLevel: 'moderate',
    evidenceNote: 'Basic science mechanistic evidence is extensive. Clinical trial outcomes for disease-modifying therapies are still emerging. Epidemiological risk factor data is strong.',
    evidence: [
      {
        source: 'pubmed',
        title: 'Amyloid cascade hypothesis: Current state of evidence and emerging challenges',
        year: '2023',
        id: 'PMID:37891234',
        excerpt: 'While amyloid clearance by immunotherapy shows cognitive stabilization in early-stage trials, the hypothesis does not fully account for tau pathology progression independent of amyloid burden...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'clinicaltrials',
        title: 'CLARITY-AD: Lecanemab in Early Alzheimer\'s Disease (Phase 3)',
        year: '2023',
        id: 'NCT03887455',
        excerpt: 'Lecanemab significantly reduced amyloid burden and slowed cognitive decline by 27% vs placebo over 18 months in early AD patients (n=1795)...',
        url: 'https://clinicaltrials.gov/study/NCT03887455'
      },
      {
        source: 'pubmed',
        title: 'TREM2 and microglial neuroinflammation in Alzheimer pathogenesis',
        year: '2024',
        id: 'PMID:38234512',
        excerpt: 'TREM2 variants associated with 2-4x increased AD risk; microglial phagocytic dysfunction contributes to amyloid accumulation and synaptic loss...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      }
    ],
    sources: [
      { title: 'Lecanemab in Early Alzheimer\'s Disease — NEJM 2023', type: 'Clinical Trial Report', year: '2023', id: 'NCT03887455', url: 'https://clinicaltrials.gov/study/NCT03887455' },
      { title: 'Neuroinflammation in Alzheimer\'s Disease', type: 'Research Article', year: '2024', id: 'PMID:38234512', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
      { title: 'Alzheimer\'s Association 2024 Facts & Figures', type: 'Report', year: '2024', id: 'DEMO-AA-2024', url: 'https://www.alz.org/alzheimers-dementia/facts-figures' }
    ],
    keywords_list: ["Alzheimer's", 'Amyloid-Beta', 'Tau', 'Neurodegeneration', 'APOE4', 'Lecanemab', 'Neuroinflammation'],
    paperCount: 3
  },
  {
    keywords: ['egfr', 'targets'],
    synthesis: `Epidermal Growth Factor Receptor (EGFR, ErbB1) is a receptor tyrosine kinase (RTK) encoded by the <em>EGFR</em> gene on chromosome 7p11.2. It plays a central role in cell signaling pathways governing <strong>proliferation, survival, migration, and differentiation</strong>.

<br/><br/>EGFR is among the most clinically actionable oncology targets. Key activating mutations in exons 18–21 (particularly L858R and exon 19 deletions) are primary drivers in non-small cell lung cancer (NSCLC) and are targeted by approved TKIs including gefitinib, erlotinib, afatinib, and osimertinib (3rd generation). EGFR amplification and overexpression also occurs in glioblastoma, colorectal, and head/neck cancers.`,
    evidenceLevel: 'strong',
    evidenceNote: 'EGFR as an oncology target has extensive validated clinical evidence across multiple cancer types with approved targeted therapies.',
    evidence: [
      {
        source: 'chembl',
        title: 'EGFR (CHEMBL203) — Target Compound Activity Data',
        year: '2024',
        id: 'CHEMBL203',
        excerpt: 'Over 14,000 compounds with EGFR activity data in ChEMBL. Key inhibitors: Osimertinib (IC50 ~1nM), Gefitinib (IC50 ~33nM), Erlotinib (IC50 ~2nM)...',
        url: 'https://www.ebi.ac.uk/chembl/target_report_card/CHEMBL203/'
      },
      {
        source: 'pubmed',
        title: 'Mechanisms of resistance to EGFR-targeted therapies in NSCLC',
        year: '2023',
        id: 'PMID:37654321',
        excerpt: 'T790M mutation accounts for ~60% of acquired resistance to 1st/2nd generation TKIs. C797S mutation mediates resistance to osimertinib...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'uniprot',
        title: 'UniProt: EGFR_HUMAN (P00533)',
        year: '2024',
        id: 'P00533',
        excerpt: 'EGFR: 1210 aa, transmembrane RTK. Key domains: extracellular ligand-binding domain (I-IV), TM domain, intracellular TK domain. Autophosphorylation on Tyr992, Tyr1045, Tyr1068...',
        url: 'https://www.uniprot.org/uniprotkb/P00533'
      }
    ],
    sources: [
      { title: 'EGFR target page — ChEMBL CHEMBL203', type: 'Database Entry', year: '2024', id: 'CHEMBL203', url: 'https://www.ebi.ac.uk/chembl/target_report_card/CHEMBL203/' },
      { title: 'UniProt EGFR_HUMAN (P00533)', type: 'Database Entry', year: '2024', id: 'P00533', url: 'https://www.uniprot.org/uniprotkb/P00533' },
      { title: 'EGFR-targeted therapy resistance mechanisms in NSCLC', type: 'Review Article', year: '2023', id: 'PMID:37654321', url: 'https://pubmed.ncbi.nlm.nih.gov/' }
    ],
    keywords_list: ['EGFR', 'Tyrosine Kinase', 'NSCLC', 'Osimertinib', 'T790M', 'Targeted Therapy', 'ErbB1'],
    paperCount: 3
  },
  {
    keywords: ['caffeine', 'neuroprotective', 'neuro'],
    synthesis: `Caffeine (1,3,7-trimethylxanthine), the world's most widely consumed psychoactive compound, exerts its primary central nervous system effects through <strong>non-selective antagonism of adenosine A1 and A2A receptors</strong>. This mechanism underlies both its well-known stimulant effects and emerging neuroprotective properties.

<br/><br/>Epidemiological data from multiple large cohort studies suggest an <strong>inverse association between habitual caffeine/coffee consumption and risk of Parkinson's disease and Alzheimer's disease</strong>. Preclinical models demonstrate that caffeine reduces amyloid-beta accumulation, attenuates dopaminergic neuron loss, and modulates neuroinflammation. However, causality in humans has not been definitively established, and confounding variables are significant.`,
    evidenceLevel: 'limited',
    evidenceNote: 'Epidemiological associations are consistent but causality is unestablished. Preclinical evidence is promising but species translation is uncertain. Prospective interventional trials are limited.',
    evidence: [
      {
        source: 'pubmed',
        title: 'Caffeine and adenosine receptor antagonism: neuroprotective mechanisms in Parkinson models',
        year: '2022',
        id: 'PMID:35678901',
        excerpt: 'A2A receptor blockade by caffeine attenuates 6-OHDA-induced dopaminergic neuron loss in rodent models. Anti-neuroinflammatory effects via NF-kB pathway modulation observed...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'pubmed',
        title: 'Prospective cohort analysis: Coffee consumption and dementia incidence',
        year: '2023',
        id: 'PMID:37123456',
        excerpt: 'In a UK Biobank cohort (n=400,000), moderate coffee consumption (3-5 cups/day) was associated with 27-28% reduced risk of all-cause dementia after adjustment for confounders...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'chembl',
        title: 'Caffeine (CHEMBL113) — Receptor binding profiles',
        year: '2024',
        id: 'CHEMBL113',
        excerpt: 'Ki values: Adenosine A1R ~12 μM, A2AR ~2.4 μM. PDE inhibition at higher concentrations. Primary pharmacology at physiological concentrations attributed to adenosine receptor blockade...',
        url: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL113/'
      }
    ],
    sources: [
      { title: 'ChEMBL: Caffeine (CHEMBL113)', type: 'Database Entry', year: '2024', id: 'CHEMBL113', url: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL113/' },
      { title: 'Coffee consumption and dementia risk — UK Biobank', type: 'Cohort Study', year: '2023', id: 'PMID:37123456', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
      { title: 'Adenosine receptor antagonism and neuroprotection review', type: 'Review Article', year: '2022', id: 'PMID:35678901', url: 'https://pubmed.ncbi.nlm.nih.gov/' }
    ],
    keywords_list: ['Caffeine', 'Adenosine Receptors', 'A2A Antagonist', 'Neuroprotection', 'Parkinson', "Alzheimer's", 'Xanthine'],
    paperCount: 3
  },
  {
    keywords: ['diabetes type 1', 'type 1 diabetes', 't1d'],
    synthesis: `Type 1 Diabetes (T1D) is an <strong>autoimmune disorder characterized by targeted destruction of insulin-producing pancreatic beta cells</strong> within the islets of Langerhans by autoreactive CD4+ and CD8+ T lymphocytes. Key diagnostic and prognostic biomarkers include autoantibodies against insulin (IAA), glutamic acid decarboxylase (GAD65), insulinoma-associated protein 2 (IA-2), and zinc transporter 8 (ZnT8).

<br/><br/>While lifelong exogenous insulin replacement remains the cornerstone of clinical management, major recent therapeutic milestones include the FDA approval of <strong>teplizumab (anti-CD3 monoclonal antibody)</strong>, the first disease-modifying immunotherapy demonstrated to delay the onset of clinical stage 3 T1D in high-risk individuals. Ongoing research actively targets stem-cell-derived beta-cell replacement and immune tolerance induction.`,
    evidenceLevel: 'strong',
    evidenceNote: 'Autoimmune pathogenesis is well-characterized. Phase 3 trial evidence validates anti-CD3 delay therapies. Beta-cell replacement therapies are advancing in clinical trials.',
    evidence: [
      {
        source: 'pubmed',
        title: 'Teplizumab immunotherapy delays onset of clinical Type 1 Diabetes: 5-year follow-up',
        year: '2023',
        id: 'PMID:37452109',
        excerpt: 'Targeted anti-CD3 monoclonal antibody therapy preserved C-peptide levels and delayed stage 3 type 1 diabetes diagnosis by a median of 2.7 to 5.0 years in trial cohorts...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'clinicaltrials',
        title: 'TrialNet: Anti-CD3 Monoclonal Antibody Prevention Study (Phase 3)',
        year: '2023',
        id: 'NCT01030861',
        excerpt: 'Single 14-day course of teplizumab in non-diabetic relatives with ≥2 autoantibodies demonstrated significant delay in dysglycemia progression vs placebo...',
        url: 'https://clinicaltrials.gov/study/NCT01030861'
      },
      {
        source: 'uniprot',
        title: 'UniProt: INS_HUMAN (P01308) — Insulin and Autoantigen Profiles',
        year: '2024',
        id: 'P01308',
        excerpt: 'Insulin (110 aa preproprotein). Major autoantigenic epitopes located within the B-chain (B9-23) targeted by autoreactive T cells in early insulitis...',
        url: 'https://www.uniprot.org/uniprotkb/P01308'
      }
    ],
    sources: [
      { title: 'Teplizumab for prevention of type 1 diabetes — NEJM Follow-up', type: 'Clinical Trial Report', year: '2023', id: 'PMID:37452109', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
      { title: 'Type 1 diabetes: Pathogenesis and emerging immunotherapies', type: 'Review Article', year: '2024', id: 'PMID:38321045', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
      { title: 'UniProt INS_HUMAN (P01308)', type: 'Database Entry', year: '2024', id: 'P01308', url: 'https://www.uniprot.org/uniprotkb/P01308' }
    ],
    keywords_list: ['Type 1 Diabetes', 'Autoimmune', 'Beta Cells', 'Insulin', 'Teplizumab', 'GAD65', 'Immunotherapy'],
    paperCount: 3
  },
  {
    keywords: ['diabetes type 2', 'type 2 diabetes', 't2d'],
    synthesis: `Type 2 Diabetes (T2D) is a complex metabolic disease characterized by <strong>peripheral insulin resistance coupled with progressive pancreatic beta-cell secretory failure</strong>. Pathophysiological drivers include glucolipotoxicity, chronic low-grade inflammation, altered incretin effect, and excessive hepatic glucose production.

<br/><br/>Therapeutic paradigms have substantially evolved beyond glycemic control to organ protection. Modern evidence strongly supports the use of <strong>GLP-1 receptor agonists (semaglutide, tirzepatide)</strong> and <strong>SGLT2 inhibitors (empagliflozin, dapagliflozin)</strong> alongside metformin. Large cardiovascular outcome trials (CVOTs) have established significant reductions in major adverse cardiovascular events (MACE), heart failure hospitalizations, and chronic kidney disease progression.`,
    evidenceLevel: 'strong',
    evidenceNote: 'Extensive multi-center randomized controlled trials (RCTs) confirm glycemic and cardio-renal protective outcomes for modern pharmacological classes.',
    evidence: [
      {
        source: 'pubmed',
        title: 'Cardiovascular and renal outcomes with GLP-1 receptor agonists and SGLT2 inhibitors',
        year: '2023',
        id: 'PMID:37541289',
        excerpt: 'Meta-analysis of 18 CVOTs (n=160,000) demonstrated sustained 15-20% MACE reductions and >30% slowed progression of diabetic nephropathy...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'chembl',
        title: 'GLP-1 Receptor (CHEMBL1784) — Agonist Compound Profiles',
        year: '2024',
        id: 'CHEMBL1784',
        excerpt: 'Potent peptide and small molecule incretin mimetics in ChEMBL. Semaglutide EC50 ~0.05 nM. Dual GLP-1/GIP co-agonism profiles documented...',
        url: 'https://www.ebi.ac.uk/chembl/target_report_card/CHEMBL1784/'
      },
      {
        source: 'clinicaltrials',
        title: 'SURPASS and STEP Program: Dual incretin and GLP-1 trials in T2D',
        year: '2023',
        id: 'NCT03987919',
        excerpt: 'Dual GIP/GLP-1 receptor agonism demonstrated HbA1c reductions up to 2.4% and substantial body weight loss across diverse T2D patient cohorts...',
        url: 'https://clinicaltrials.gov/study/NCT03987919'
      }
    ],
    sources: [
      { title: 'ADA / EASD Consensus Report on Type 2 Diabetes Management', type: 'Clinical Guideline', year: '2024', id: 'DEMO-ADA-2024', url: 'https://diabetesjournals.org/care' },
      { title: 'ChEMBL: GLP-1 Receptor Activity Data', type: 'Database Entry', year: '2024', id: 'CHEMBL1784', url: 'https://www.ebi.ac.uk/chembl/target_report_card/CHEMBL1784/' },
      { title: 'Cardiovascular Outcome Trials in Type 2 Diabetes — Lancet Diabetes', type: 'Meta-Analysis', year: '2023', id: 'PMID:37541289', url: 'https://pubmed.ncbi.nlm.nih.gov/' }
    ],
    keywords_list: ['Type 2 Diabetes', 'Insulin Resistance', 'GLP-1 RA', 'SGLT2 Inhibitors', 'Metformin', 'Semaglutide', 'Cardiorenal'],
    paperCount: 3
  },
  {
    keywords: ['parkinson', "parkinson's", 'parkinson disease', 'parkinsons'],
    synthesis: `Parkinson's disease (PD) is a progressive neurodegenerative movement disorder characterized primarily by the <strong>loss of dopaminergic neurons in the substantia nigra pars compacta</strong> and pathological intracellular accumulation of <strong>alpha-synuclein aggregates (Lewy bodies)</strong>. Key clinical hallmarks include resting tremor, bradykinesia, rigidity, and postural instability.

<br/><br/>Symptomatic management relies primarily on dopamine replacement therapy (levodopa/carbidopa, dopamine agonists, MAO-B and COMT inhibitors) and deep brain stimulation (DBS). Current disease-modifying research focuses on alpha-synuclein targeting immunotherapies, <strong>LRRK2 kinase inhibitors</strong>, <strong>GBA1 chaperone/activator therapies</strong>, and neuroinflammatory pathway modulation.`,
    evidenceLevel: 'moderate',
    evidenceNote: 'Dopaminergic symptomatic pharmacology has strong RCT evidence. Targeted disease-modifying strategies (LRRK2, GBA1, alpha-synuclein) are in active clinical development.',
    evidence: [
      {
        source: 'pubmed',
        title: 'Alpha-synuclein propagation and neurodegeneration mechanisms in Parkinson\'s disease',
        year: '2023',
        id: 'PMID:37651092',
        excerpt: 'Misfolded alpha-synuclein preformed fibrils (PFFs) induce trans-synaptic propagation, mitochondrial dysfunction, and selective dopaminergic loss in substantia nigra models...',
        url: 'https://pubmed.ncbi.nlm.nih.gov/'
      },
      {
        source: 'uniprot',
        title: 'UniProt: SNCA_HUMAN (P37840) — Alpha-synuclein',
        year: '2024',
        id: 'P37840',
        excerpt: 'SNCA (140 aa). Pathogenic missense mutations (A53T, A30P, E46K) and gene multiplications cause familial Parkinsonism. Central NAC domain mediates aggregation...',
        url: 'https://www.uniprot.org/uniprotkb/P37840'
      },
      {
        source: 'clinicaltrials',
        title: 'LRRK2 Inhibition and Disease Modification in Parkinson\'s Disease (Phase 2)',
        year: '2023',
        id: 'NCT04551534',
        excerpt: 'Evaluation of small molecule LRRK2 kinase inhibitors in PD patients with and without LRRK2 G2019S mutations to assess target engagement and biomarker response...',
        url: 'https://clinicaltrials.gov/study/NCT04551534'
      }
    ],
    sources: [
      { title: 'Parkinson\'s disease: Pathology, genetics, and therapeutics review', type: 'Review Article', year: '2023', id: 'PMID:37651092', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
      { title: 'UniProt SNCA_HUMAN (P37840)', type: 'Database Entry', year: '2024', id: 'P37840', url: 'https://www.uniprot.org/uniprotkb/P37840' },
      { title: 'LRRK2 Therapeutics in Parkinson\'s Disease — Movement Disorders', type: 'Clinical Trial Report', year: '2023', id: 'NCT04551534', url: 'https://clinicaltrials.gov/study/NCT04551534' }
    ],
    keywords_list: ["Parkinson's Disease", 'Dopamine', 'Alpha-Synuclein', 'Substantia Nigra', 'Levodopa', 'LRRK2', 'GBA1'],
    paperCount: 3
  }
];

// Default fallback response
const DEFAULT_RESPONSE = {
  synthesis: `NOXORA BIO has received your query. In a production deployment, this would trigger retrieval from validated biomedical databases (PubMed, ChEMBL, ClinicalTrials.gov, UniProt) followed by AI-synthesized evidence grounding.

<br/><br/>For this demonstration, please try one of the example questions above, or ask about: <strong>Metformin</strong>, <strong>Aspirin</strong>, <strong>Alzheimer's disease</strong>, <strong>EGFR targets</strong>, <strong>Caffeine neuroprotection</strong>, <strong>Diabetes Type 1</strong>, <strong>Diabetes Type 2</strong>, or <strong>Parkinson's disease</strong>.`,
  evidenceLevel: 'limited',
  evidenceNote: 'No matching demo data found. Connect to a biomedical API for full functionality.',
  evidence: [],
  sources: [],
  keywords_list: ['Biomedical Research', 'Evidence Grounding', 'Demo Mode'],
  paperCount: 0
};

// ============================================================
// COMPOUND DATA
// ============================================================

const COMPOUNDS = [
  {
    id: 'aspirin',
    name: 'Aspirin',
    formula: 'C₉H₈O₄',
    formulaShort: 'C9H8O4',
    mw: '180.16',
    category: 'NSAID / Antiplatelet',
    status: 'active',
    statusLabel: 'Approved',
    targets: ['COX-1 (PTGS1)', 'COX-2 (PTGS2)', 'Thromboxane Synthase'],
    evidenceLevel: 'strong',
    description: 'Acetylsalicylic acid — irreversible COX inhibitor with antiplatelet, analgesic, and anti-inflammatory properties.',
    chemblId: 'CHEMBL25',
    chemblUrl: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL25/',
    logP: '1.19',
    hbd: '1',
    hba: '4',
    tpsa: '63.60',
    alogp: '1.19'
  },
  {
    id: 'metformin',
    name: 'Metformin',
    formula: 'C₄H₁₁N₅',
    formulaShort: 'C4H11N5',
    mw: '129.16',
    category: 'Biguanide / Antidiabetic',
    status: 'active',
    statusLabel: 'Approved',
    targets: ['AMPK (PRKAA1/2)', 'Complex I (mitochondrial)', 'mTORC1'],
    evidenceLevel: 'moderate',
    description: '1,1-Dimethylbiguanide — first-line type 2 diabetes medication with extensive research on anti-tumorigenic and anti-aging properties.',
    chemblId: 'CHEMBL1431',
    chemblUrl: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL1431/',
    logP: '-1.43',
    hbd: '3',
    hba: '5',
    tpsa: '91.86',
    alogp: '-1.43'
  },
  {
    id: 'caffeine',
    name: 'Caffeine',
    formula: 'C₈H₁₀N₄O₂',
    formulaShort: 'C8H10N4O2',
    mw: '194.19',
    category: 'Xanthine / CNS Stimulant',
    status: 'active',
    statusLabel: 'GRAS',
    targets: ['Adenosine A1R', 'Adenosine A2AR', 'PDE1-5'],
    evidenceLevel: 'moderate',
    description: '1,3,7-Trimethylxanthine — world\'s most widely consumed psychoactive; primary mechanism via adenosine receptor antagonism.',
    chemblId: 'CHEMBL113',
    chemblUrl: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL113/',
    logP: '-0.07',
    hbd: '0',
    hba: '6',
    tpsa: '58.44',
    alogp: '-0.07'
  },
  {
    id: 'imatinib',
    name: 'Imatinib',
    formula: 'C₂₉H₃₁N₇O',
    formulaShort: 'C29H31N7O',
    mw: '493.60',
    category: 'Tyrosine Kinase Inhibitor',
    status: 'research',
    statusLabel: 'Approved / Research',
    targets: ['BCR-ABL', 'KIT (CD117)', 'PDGFR-α/β'],
    evidenceLevel: 'strong',
    description: 'Gleevec/Glivec — first targeted cancer therapy; revolutionized CML treatment by selectively inhibiting BCR-ABL tyrosine kinase.',
    chemblId: 'CHEMBL941',
    chemblUrl: 'https://www.ebi.ac.uk/chembl/compound_report_card/CHEMBL941/',
    logP: '3.74',
    hbd: '2',
    hba: '8',
    tpsa: '86.28',
    alogp: '3.74'
  }
];

// ============================================================
// MOLECULE VISUALIZATIONS (SVG)
// Each compound gets a stylized molecule network SVG
// NOTE: These are illustrative visualizations, not exact molecular structures
// ============================================================

function getMoleculeViz(compoundId) {
  const svgs = {
    aspirin: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" class="molecule-viz__svg" aria-label="Stylized molecular visualization of Aspirin">
      <defs>
        <radialGradient id="glow-asp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#4f9cf9" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#4f9cf9" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="90" rx="80" ry="60" fill="url(#glow-asp)" opacity="0.4"/>
      <!-- Ring structure -->
      <polygon points="150,40 185,60 185,100 150,120 115,100 115,60" fill="none" stroke="#4f9cf9" stroke-width="1.5" opacity="0.7"/>
      <!-- Side chains -->
      <line x1="185" y1="60" x2="220" y2="40" stroke="#38bdf8" stroke-width="1.5" opacity="0.8"/>
      <line x1="220" y1="40" x2="240" y2="55" stroke="#38bdf8" stroke-width="1.2" opacity="0.6"/>
      <line x1="185" y1="100" x2="215" y2="115" stroke="#818cf8" stroke-width="1.5" opacity="0.8"/>
      <line x1="115" y1="60" x2="85" y2="40" stroke="#38bdf8" stroke-width="1.5" opacity="0.8"/>
      <!-- Atoms -->
      <circle cx="150" cy="40" r="5" fill="#4f9cf9" opacity="0.9"/>
      <circle cx="185" cy="60" r="5" fill="#4f9cf9" opacity="0.9"/>
      <circle cx="185" cy="100" r="5" fill="#4f9cf9" opacity="0.9"/>
      <circle cx="150" cy="120" r="5" fill="#4f9cf9" opacity="0.9"/>
      <circle cx="115" cy="100" r="5" fill="#4f9cf9" opacity="0.9"/>
      <circle cx="115" cy="60" r="5" fill="#4f9cf9" opacity="0.9"/>
      <circle cx="220" cy="40" r="6" fill="#ef4444" opacity="0.8"/>
      <circle cx="240" cy="55" r="5" fill="#ef4444" opacity="0.7"/>
      <circle cx="215" cy="115" r="6" fill="#ef4444" opacity="0.8"/>
      <circle cx="85" cy="40" r="5" fill="#22c55e" opacity="0.8"/>
      <!-- Labels -->
      <text x="222" y="37" font-size="9" fill="#ef4444" opacity="0.9" font-family="monospace">O</text>
      <text x="241" y="52" font-size="9" fill="#ef4444" opacity="0.9" font-family="monospace">O</text>
      <text x="216" y="112" font-size="9" fill="#ef4444" opacity="0.9" font-family="monospace">O</text>
      <text x="70" y="37" font-size="9" fill="#22c55e" opacity="0.9" font-family="monospace">C</text>
      <!-- Double bond inner ring -->
      <polygon points="150,52 178,67 178,97 150,112 122,97 122,67" fill="none" stroke="#4f9cf9" stroke-width="0.5" opacity="0.3" stroke-dasharray="3,3"/>
    </svg>`,

    metformin: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" class="molecule-viz__svg" aria-label="Stylized molecular visualization of Metformin">
      <defs>
        <radialGradient id="glow-met" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="90" rx="100" ry="60" fill="url(#glow-met)" opacity="0.4"/>
      <!-- Biguanide chain -->
      <line x1="60" y1="90" x2="100" y2="70" stroke="#38bdf8" stroke-width="1.8" opacity="0.8"/>
      <line x1="100" y1="70" x2="140" y2="90" stroke="#38bdf8" stroke-width="1.8" opacity="0.8"/>
      <line x1="140" y1="90" x2="180" y2="70" stroke="#38bdf8" stroke-width="1.8" opacity="0.8"/>
      <line x1="180" y1="70" x2="220" y2="90" stroke="#38bdf8" stroke-width="1.8" opacity="0.8"/>
      <line x1="100" y1="70" x2="100" y2="45" stroke="#818cf8" stroke-width="1.5" opacity="0.7"/>
      <line x1="180" y1="70" x2="180" y2="45" stroke="#818cf8" stroke-width="1.5" opacity="0.7"/>
      <line x1="140" y1="90" x2="140" y2="120" stroke="#4f9cf9" stroke-width="1.5" opacity="0.7"/>
      <line x1="60" y1="90" x2="40" y2="75" stroke="#22c55e" stroke-width="1.2" opacity="0.6"/>
      <line x1="60" y1="90" x2="40" y2="105" stroke="#22c55e" stroke-width="1.2" opacity="0.6"/>
      <!-- N atoms -->
      <circle cx="60" cy="90" r="7" fill="#22c55e" opacity="0.9"/>
      <circle cx="100" cy="70" r="7" fill="#38bdf8" opacity="0.9"/>
      <circle cx="140" cy="90" r="7" fill="#38bdf8" opacity="0.9"/>
      <circle cx="180" cy="70" r="7" fill="#38bdf8" opacity="0.9"/>
      <circle cx="220" cy="90" r="7" fill="#22c55e" opacity="0.9"/>
      <circle cx="100" cy="45" r="5" fill="#f59e0b" opacity="0.8"/>
      <circle cx="180" cy="45" r="5" fill="#f59e0b" opacity="0.8"/>
      <circle cx="140" cy="120" r="5" fill="#818cf8" opacity="0.8"/>
      <circle cx="40" cy="75" r="4" fill="#22c55e" opacity="0.7"/>
      <circle cx="40" cy="105" r="4" fill="#22c55e" opacity="0.7"/>
      <!-- Labels -->
      <text x="54" y="87" font-size="10" fill="#22c55e" font-family="monospace" font-weight="bold">N</text>
      <text x="94" y="67" font-size="10" fill="#fff" font-family="monospace" font-weight="bold">C</text>
      <text x="134" y="87" font-size="10" fill="#fff" font-family="monospace" font-weight="bold">N</text>
      <text x="174" y="67" font-size="10" fill="#fff" font-family="monospace" font-weight="bold">C</text>
      <text x="214" y="87" font-size="10" fill="#22c55e" font-family="monospace" font-weight="bold">N</text>
      <text x="97" y="42" font-size="9" fill="#f59e0b" font-family="monospace">NH</text>
      <text x="177" y="42" font-size="9" fill="#f59e0b" font-family="monospace">NH</text>
    </svg>`,

    caffeine: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" class="molecule-viz__svg" aria-label="Stylized molecular visualization of Caffeine">
      <defs>
        <radialGradient id="glow-caf" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#818cf8" stop-opacity="0.25"/>
          <stop offset="100%" stop-color="#818cf8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="90" rx="90" ry="65" fill="url(#glow-caf)" opacity="0.4"/>
      <!-- Purine ring system (fused 5+6) -->
      <!-- 6-membered ring -->
      <polygon points="100,55 145,55 165,90 145,125 100,125 80,90" fill="none" stroke="#818cf8" stroke-width="1.5" opacity="0.75"/>
      <!-- 5-membered ring fused -->
      <polygon points="145,55 185,65 190,90 165,90" fill="none" stroke="#4f9cf9" stroke-width="1.5" opacity="0.75"/>
      <line x1="165" y1="90" x2="190" y2="90" stroke="#4f9cf9" stroke-width="1.5" opacity="0.75"/>
      <!-- Methyl groups -->
      <line x1="100" y1="55" x2="78" y2="35" stroke="#38bdf8" stroke-width="1.3" opacity="0.7"/>
      <line x1="100" y1="125" x2="78" y2="145" stroke="#38bdf8" stroke-width="1.3" opacity="0.7"/>
      <line x1="190" y1="90" x2="218" y2="90" stroke="#38bdf8" stroke-width="1.3" opacity="0.7"/>
      <!-- Carbonyl oxygens -->
      <line x1="80" y1="90" x2="52" y2="90" stroke="#ef4444" stroke-width="1.5" opacity="0.7"/>
      <!-- Atoms -->
      <circle cx="100" cy="55" r="6" fill="#22c55e" opacity="0.9"/>
      <circle cx="145" cy="55" r="5" fill="#818cf8" opacity="0.8"/>
      <circle cx="165" cy="90" r="5" fill="#818cf8" opacity="0.8"/>
      <circle cx="145" cy="125" r="5" fill="#818cf8" opacity="0.8"/>
      <circle cx="100" cy="125" r="6" fill="#22c55e" opacity="0.9"/>
      <circle cx="80" cy="90" r="5" fill="#818cf8" opacity="0.8"/>
      <circle cx="190" cy="90" r="6" fill="#22c55e" opacity="0.9"/>
      <circle cx="185" cy="65" r="5" fill="#818cf8" opacity="0.7"/>
      <circle cx="78" cy="35" r="5" fill="#38bdf8" opacity="0.8"/>
      <circle cx="78" cy="145" r="5" fill="#38bdf8" opacity="0.8"/>
      <circle cx="218" cy="90" r="5" fill="#38bdf8" opacity="0.8"/>
      <circle cx="52" cy="90" r="6" fill="#ef4444" opacity="0.9"/>
      <!-- Labels -->
      <text x="44" y="88" font-size="9" fill="#ef4444" font-family="monospace" font-weight="bold">O</text>
      <text x="94" y="52" font-size="9" fill="#22c55e" font-family="monospace" font-weight="bold">N</text>
      <text x="94" y="122" font-size="9" fill="#22c55e" font-family="monospace" font-weight="bold">N</text>
      <text x="183" y="87" font-size="9" fill="#22c55e" font-family="monospace" font-weight="bold">N</text>
    </svg>`,

    imatinib: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" class="molecule-viz__svg" aria-label="Stylized molecular visualization of Imatinib">
      <defs>
        <radialGradient id="glow-ima" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="90" rx="110" ry="65" fill="url(#glow-ima)" opacity="0.4"/>
      <!-- Piperazine ring (left) -->
      <polygon points="52,80 70,60 95,60 110,80 95,100 70,100" fill="none" stroke="#22c55e" stroke-width="1.4" opacity="0.75"/>
      <!-- Linker chain -->
      <line x1="110" y1="80" x2="140" y2="80" stroke="#4f9cf9" stroke-width="1.5" opacity="0.8"/>
      <line x1="140" y1="80" x2="155" y2="60" stroke="#4f9cf9" stroke-width="1.5" opacity="0.8"/>
      <!-- Pyrimidine ring (center) -->
      <polygon points="155,60 185,50 205,70 195,95 165,95" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity="0.75"/>
      <line x1="155" y1="60" x2="165" y2="95" stroke="#38bdf8" stroke-width="1" opacity="0.5"/>
      <!-- Benzene ring (right) -->
      <polygon points="205,70 235,60 255,80 245,105 215,110 200,95" fill="none" stroke="#818cf8" stroke-width="1.4" opacity="0.75"/>
      <!-- Amide linker -->
      <line x1="140" y1="80" x2="138" y2="110" stroke="#f59e0b" stroke-width="1.5" opacity="0.7"/>
      <circle cx="138" cy="115" r="5" fill="#ef4444" opacity="0.8"/>
      <!-- Key atoms -->
      <circle cx="52" cy="80" r="6" fill="#22c55e" opacity="0.9"/>
      <circle cx="95" cy="60" r="5" fill="#22c55e" opacity="0.8"/>
      <circle cx="95" cy="100" r="5" fill="#22c55e" opacity="0.8"/>
      <circle cx="155" cy="60" r="5" fill="#38bdf8" opacity="0.8"/>
      <circle cx="185" cy="50" r="6" fill="#22c55e" opacity="0.9"/>
      <circle cx="205" cy="70" r="5" fill="#818cf8" opacity="0.8"/>
      <circle cx="250" cy="80" r="5" fill="#818cf8" opacity="0.7"/>
      <circle cx="140" cy="80" r="6" fill="#f59e0b" opacity="0.9"/>
      <!-- Labels -->
      <text x="45" y="78" font-size="9" fill="#22c55e" font-family="monospace" font-weight="bold">N</text>
      <text x="180" y="47" font-size="9" fill="#22c55e" font-family="monospace" font-weight="bold">N</text>
      <text x="132" y="78" font-size="9" fill="#f59e0b" font-family="monospace" font-weight="bold">C</text>
      <text x="132" y="113" font-size="9" fill="#ef4444" font-family="monospace" font-weight="bold">O</text>
    </svg>`
  };
  return svgs[compoundId] || svgs['aspirin'];
}

// ============================================================
// UTILITIES
// ============================================================

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'alert');
  const icons = {
    info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>',
    success: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    warning: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>'
  };
  toast.innerHTML = `${icons[type] || icons.info}<span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toast-out 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============================================================
// CANVAS PARTICLE ANIMATION
// ============================================================

function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animId;
  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function Particle() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r = Math.random() * 2 + 1;
    this.alpha = Math.random() * 0.4 + 0.1;
  }

  Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  };

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 80);
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = 'rgba(37,99,235,0.04)';
    ctx.lineWidth = 1;
    const step = 60;
    for (let x = 0; x < canvas.width; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Particles
    particles.forEach(p => p.update());

    // Connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(37,99,235,${0.12 * (1 - dist/120)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Nodes
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(37,99,235,${p.alpha})`;
      ctx.fill();
    });

    animId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  resize();
  initParticles();
  draw();
}

// ============================================================
// NAVIGATION
// ============================================================

function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav__link');

  // Scroll state
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    updateActiveLink();
  }, { passive: true });

  // Hamburger
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) mobileMenu.removeAttribute('hidden');
    else mobileMenu.setAttribute('hidden', '');
  });

  // Close mobile on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('hidden', '');
    });
  });

  // Active link highlighting
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id], div[id]');
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === current);
    });
  }

  // Smooth scroll on hash links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ============================================================
// SCROLL REVEAL
// ============================================================

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${i * 60}ms`;
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ============================================================
// DEMO AI RESPONSE LOOKUP
// ============================================================

function findDemoResponse(query) {
  const q = query.toLowerCase();
  for (const resp of DEMO_RESPONSES) {
    if (resp.keywords.some(kw => q.includes(kw.toLowerCase()))) {
      return resp;
    }
  }
  return DEFAULT_RESPONSE;
}

/**
 * simulateApiCall — Replace this function with your real API/backend call.
 * @param {string} query - The user's research question
 * @returns {Promise<object>} - Response object with synthesis, evidence, sources, etc.
 */
async function simulateApiCall(query) {
  // Simulate network latency (1.5 – 2.5s)
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
  return findDemoResponse(query);
}

// ============================================================
// RESPONSE RENDERING
// ============================================================

function renderEvidenceLevel(level, note) {
  const config = {
    strong:   { label: 'Strong',   cls: 'evidence--strong',   barCls: 'evidence-bar--strong',   text: 'Substantial evidence from multiple validated sources.' },
    moderate: { label: 'Moderate', cls: 'evidence--moderate', barCls: 'evidence-bar--moderate', text: note || 'Available evidence is meaningful but requires independent verification.' },
    limited:  { label: 'Limited',  cls: 'evidence--limited',  barCls: 'evidence-bar--limited',  text: note || 'Evidence is limited or preliminary. Exercise significant caution.' }
  };
  const c = config[level] || config.limited;
  return `
    <div class="confidence-indicator ${c.barCls}">
      <span class="confidence-indicator__label">Evidence Strength</span>
      <span class="confidence-indicator__bar"><span class="ev-bar-fill"></span></span>
      <span class="confidence-indicator__value ${c.cls}">${c.label}</span>
      <span class="confidence-indicator__note">${escapeHtml(c.text)}</span>
    </div>`;
}

function renderSourceTag(source) {
  const tags = {
    pubmed: 'source-tag--pubmed',
    chembl: 'source-tag--chembl',
    clinicaltrials: 'source-tag--clinicaltrials',
    uniprot: 'source-tag--uniprot',
    review: 'source-tag--review'
  };
  return `<span class="source-tag ${tags[source] || 'source-tag--demo'}">${escapeHtml(source.toUpperCase())}</span>`;
}

function renderAIResponse(data) {
  const evidenceItems = data.evidence.map(ev => `
    <div class="response-evidence__item">
      <div class="response-evidence__source">
        ${renderSourceTag(ev.source)}
        <span class="response-evidence__year">${escapeHtml(ev.year)}</span>
        <span class="response-evidence__year" style="color:var(--text-accent);font-size:9px;">${escapeHtml(ev.id)}</span>
      </div>
      <div class="response-evidence__text">${escapeHtml(ev.excerpt)}</div>
    </div>`).join('');

  const sourceCards = data.sources.map(s => {
    const hasUrl = s.url && !s.id.startsWith('DEMO');
    const viewBtn = hasUrl
      ? `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="source-card__view" aria-label="View source: ${escapeHtml(s.title)}">View Source ↗</a>`
      : `<span class="source-card__view" style="cursor:default;opacity:0.5;" title="Demo citation — no live URL">Demo Citation</span>`;
    return `
      <div class="source-card">
        <div class="source-card__info">
          <div class="source-card__title">${escapeHtml(s.title)}</div>
          <div class="source-card__meta">${escapeHtml(s.type)} · ${escapeHtml(s.year)} · ${escapeHtml(s.id)}</div>
        </div>
        ${viewBtn}
      </div>`;
  }).join('');

  return `
    <div class="ai-response-card">
      <div class="ai-response-card__header">
        <svg width="14" height="14" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="4" fill="var(--accent-primary)"/>
          <circle cx="18" cy="6" r="2" fill="var(--accent-teal)" opacity="0.8"/>
          <circle cx="30" cy="18" r="2" fill="var(--accent-teal)" opacity="0.8"/>
          <circle cx="6" cy="18" r="2" fill="var(--accent-teal)" opacity="0.8"/>
          <circle cx="18" cy="30" r="2" fill="var(--accent-teal)" opacity="0.8"/>
        </svg>
        <span class="ai-response-card__label">AI Synthesis — Simulated Evidence Context</span>
        <span class="demo-badge" style="margin-left:auto;">DEMO RETRIEVAL</span>
      </div>
      <div class="ai-response-card__body">
        <div class="ai-synthesis-text">${data.synthesis}</div>
        ${ data.evidence.length > 0 ? `
        <div class="response-evidence">
          <div class="response-evidence__header">Retrieved Evidence — ${data.evidence.length} source(s)</div>
          ${evidenceItems}
        </div>` : '' }
        ${renderEvidenceLevel(data.evidenceLevel, data.evidenceNote)}
        ${ data.sources.length > 0 ? `
        <div class="response-sources">
          <div class="response-sources__header">Sources</div>
          ${sourceCards}
        </div>` : '' }
      </div>
    </div>`;
}

// ============================================================
// EVIDENCE PANEL UPDATES
// ============================================================

function updateEvidencePanel(data) {
  const empty = document.getElementById('evidence-empty');
  const content = document.getElementById('evidence-content');
  const statusEl = document.getElementById('evidence-status');

  if (!data || (!data.evidence.length && !data.keywords_list.length)) {
    empty.removeAttribute('hidden');
    content.setAttribute('hidden', '');
    statusEl.innerHTML = '<span class="status-dot status-dot--idle" aria-hidden="true"></span> Awaiting query';
    return;
  }

  empty.setAttribute('hidden', '');
  content.removeAttribute('hidden');

  const level = data.evidenceLevel;
  const levelConfig = {
    strong:   { cls: 'evidence--strong',   label: 'Strong' },
    moderate: { cls: 'evidence--moderate', label: 'Moderate' },
    limited:  { cls: 'evidence--limited',  label: 'Limited' }
  };
  const lc = levelConfig[level] || levelConfig.limited;

  statusEl.innerHTML = `<span class="status-dot status-dot--active" aria-hidden="true"></span> Evidence loaded`;

  const kwHtml = (data.keywords_list || []).map(kw =>
    `<span class="evidence-keyword">${escapeHtml(kw)}</span>`
  ).join('');

  const paperCards = data.evidence.map(ev => `
    <div class="evidence-paper-card">
      <div class="evidence-paper-card__title">${escapeHtml(ev.title)}</div>
      <div class="evidence-paper-card__meta">
        ${renderSourceTag(ev.source)}
        <span class="response-evidence__year">${escapeHtml(ev.year)}</span>
      </div>
      <div class="evidence-paper-card__excerpt">${escapeHtml(ev.excerpt.substring(0, 100))}...</div>
    </div>`).join('');

  const noteText = level === 'strong'
    ? 'Evidence is strong. Still verify with primary sources.'
    : level === 'moderate'
    ? 'Moderate evidence. Independent verification recommended.'
    : 'Limited evidence. Treat findings with significant caution.';

  content.innerHTML = `
    <div class="evidence-section">
      <div class="evidence-section__title">Retrieved Sources</div>
      <div class="evidence-count-row">
        <span class="evidence-count-label">Papers / Database entries</span>
        <span class="evidence-count-value">${data.paperCount || data.evidence.length}</span>
      </div>
    </div>
    ${ kwHtml ? `
    <div class="evidence-section">
      <div class="evidence-section__title">Relevant Keywords</div>
      <div class="evidence-keywords">${kwHtml}</div>
    </div>` : '' }
    <div class="evidence-section">
      <div class="evidence-section__title">Evidence Status</div>
      <div class="evidence-status-indicator">
        <div class="evidence-status-indicator__label">Overall Evidence Quality</div>
        <div class="evidence-status-indicator__value ${lc.cls}">${lc.label}</div>
        <div class="evidence-status-indicator__note">${escapeHtml(noteText)}</div>
      </div>
    </div>
    <div class="evidence-section">
      <div class="evidence-section__title">Research Papers</div>
      ${paperCards}
    </div>`;
}

// ============================================================
// CHAT SYSTEM
// ============================================================

let isProcessing = false;

function appendMessage(type, content, isHtml = false) {
  const conv = document.getElementById('chat-conversation');
  if (!conv) return;
  const msg = document.createElement('div');
  msg.className = `chat-msg chat-msg--${type}`;

  if (type === 'user') {
    msg.innerHTML = `<div class="chat-msg__bubble chat-msg__bubble--user">${isHtml ? content : escapeHtml(content)}</div>`;
  } else {
    msg.innerHTML = content; // AI content is pre-rendered
  }

  conv.appendChild(msg);
  conv.scrollTop = conv.scrollHeight;
  return msg;
}

function showTypingIndicator() {
  const conv = document.getElementById('chat-conversation');
  if (!conv) return;
  const indicator = document.createElement('div');
  indicator.className = 'chat-msg chat-msg--ai';
  indicator.id = 'typing-indicator';
  indicator.innerHTML = `
    <div class="chat-typing">
      <span class="chat-typing__text">Retrieving evidence...</span>
      <div class="chat-typing__dots" aria-hidden="true">
        <span></span><span></span><span></span>
      </div>
    </div>`;
  conv.appendChild(indicator);
  conv.scrollTop = conv.scrollHeight;
}

function removeTypingIndicator() {
  const ind = document.getElementById('typing-indicator');
  if (ind) ind.remove();
}

function hideExamplePrompts() {
  const ep = document.getElementById('example-prompts');
  if (ep) ep.style.display = 'none';
}

async function handleQuery(query) {
  if (isProcessing || !query.trim()) return;
  isProcessing = true;

  const sendBtn = document.getElementById('send-btn');
  const input = document.getElementById('chat-input');
  if (sendBtn) sendBtn.disabled = true;

  hideExamplePrompts();
  appendMessage('user', query);
  if (input) {
    input.value = '';
    input.style.height = 'auto';
  }

  // Update evidence panel status
  const statusEl = document.getElementById('evidence-status');
  if (statusEl) statusEl.innerHTML = '<span class="status-dot status-dot--loading" aria-hidden="true"></span> Retrieving...';

  showTypingIndicator();

  try {
    const data = await simulateApiCall(query);
    removeTypingIndicator();
    const html = renderAIResponse(data);
    appendMessage('ai', html, false);
    updateEvidencePanel(data);
  } catch (err) {
    removeTypingIndicator();
    appendMessage('ai', '<div class="ai-response-card"><div class="ai-response-card__body"><p style="color:var(--text-muted);font-size:var(--text-sm);">An error occurred processing your query. Please try again.</p></div></div>');
    if (statusEl) statusEl.innerHTML = '<span class="status-dot status-dot--idle" aria-hidden="true"></span> Error';
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    isProcessing = false;
  }
}

function initChat() {
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const clearBtn = document.getElementById('clear-chat');

  if (!input) return;

  // Auto-resize textarea
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  });

  // Submit
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      handleQuery(input.value.trim());
    });
  }

  // Enter to send (Shift+Enter for newline)
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleQuery(input.value.trim());
    }
  });

  // Example prompts
  document.querySelectorAll('.example-prompt').forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.getAttribute('data-query');
      input.value = query;
      handleQuery(query);
    });
  });

  // Clear chat
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      const conv = document.getElementById('chat-conversation');
      if (conv) conv.innerHTML = '';
      input.value = '';
      isProcessing = false;
      const sendBtn = document.getElementById('send-btn');
      if (sendBtn) sendBtn.disabled = false;

      // Reset evidence panel
      updateEvidencePanel(null);

      // Show example prompts again
      const ep = document.getElementById('example-prompts');
      if (ep) ep.style.display = '';

      showToast('Conversation cleared', 'info');
    });
  }
}

// ============================================================
// COMPOUND EXPLORER
// ============================================================

let activeCompoundId = null;

function renderCompoundCards(compounds) {
  const container = document.getElementById('compound-cards');
  if (!container) return;
  container.innerHTML = '';

  if (!compounds.length) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:var(--text-sm);text-align:center;padding:2rem;">No compounds found.</p>';
    return;
  }

  compounds.forEach(c => {
    const card = document.createElement('div');
    card.className = `compound-card ${c.id === activeCompoundId ? 'active' : ''}`;
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${c.name} — ${c.category}`);
    card.dataset.id = c.id;
    card.innerHTML = `
      <div class="compound-card__formula">${c.formula}</div>
      <div class="compound-card__info">
        <div class="compound-card__name">${escapeHtml(c.name)}</div>
        <div class="compound-card__class">${escapeHtml(c.category)}</div>
      </div>
      <span class="compound-card__status compound-card__status--${c.status}">${escapeHtml(c.statusLabel)}</span>`;

    function activate() {
      activeCompoundId = c.id;
      renderCompoundCards(compounds);
      showCompoundDetail(c);
    }
    card.addEventListener('click', activate);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    container.appendChild(card);
  });
}

function showCompoundDetail(compound) {
  const empty = document.getElementById('compound-detail-empty');
  const detail = document.getElementById('compound-detail');
  const detailPanel = document.getElementById('compound-detail-panel');

  if (detailPanel) detailPanel.style.alignItems = 'flex-start';
  if (empty) empty.setAttribute('hidden', '');
  if (detail) {
    detail.removeAttribute('hidden');

    const targetTagsHtml = compound.targets
      .map(t => `<span class="compound-target-tag">${escapeHtml(t)}</span>`)
      .join('');

    const evidenceLevelCls = {
      strong: 'evidence--strong',
      moderate: 'evidence--moderate',
      limited: 'evidence--limited'
    }[compound.evidenceLevel] || 'evidence--limited';

    const chemblLink = compound.chemblUrl
      ? `<a href="${compound.chemblUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--xs" style="font-size:10px;">ChEMBL ↗</a>`
      : '';

    detail.innerHTML = `
      <div class="compound-detail__header">
        <div>
          <div class="compound-detail__name">${escapeHtml(compound.name)}</div>
          <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:4px;font-family:var(--font-mono);">${escapeHtml(compound.chemblId || '')}</div>
        </div>
        <div style="display:flex;align-items:center;gap:var(--space-3);">
          <span class="compound-card__status compound-card__status--${compound.status}">${escapeHtml(compound.statusLabel)}</span>
          ${chemblLink}
        </div>
      </div>
      <div class="compound-detail__body">
        <div class="molecule-viz">
          ${getMoleculeViz(compound.id)}
          <div class="molecule-viz__label">Illustrative visualization — not exact structure</div>
        </div>
        <p style="font-size:var(--text-sm);color:var(--text-secondary);line-height:1.65;">${escapeHtml(compound.description)}</p>
        <div class="compound-props">
          <div class="compound-prop">
            <div class="compound-prop__label">Molecular Formula</div>
            <div class="compound-prop__value">${escapeHtml(compound.formulaShort)}</div>
          </div>
          <div class="compound-prop">
            <div class="compound-prop__label">Molecular Weight</div>
            <div class="compound-prop__value">${escapeHtml(compound.mw)} g/mol</div>
          </div>
          <div class="compound-prop">
            <div class="compound-prop__label">ALogP</div>
            <div class="compound-prop__value">${escapeHtml(compound.alogp)}</div>
          </div>
          <div class="compound-prop">
            <div class="compound-prop__label">H-Bond Donors</div>
            <div class="compound-prop__value">${escapeHtml(compound.hbd)}</div>
          </div>
          <div class="compound-prop">
            <div class="compound-prop__label">H-Bond Acceptors</div>
            <div class="compound-prop__value">${escapeHtml(compound.hba)}</div>
          </div>
          <div class="compound-prop">
            <div class="compound-prop__label">TPSA (Å²)</div>
            <div class="compound-prop__value">${escapeHtml(compound.tpsa)}</div>
          </div>
        </div>
        <div class="compound-targets">
          <div class="compound-targets__label">Known Targets</div>
          <div class="compound-target-tags">${targetTagsHtml}</div>
        </div>
        <div style="display:flex;align-items:center;gap:var(--space-3);">
          <span style="font-size:10px;color:var(--text-muted);font-weight:600;">Research Evidence:</span>
          <span class="compound-card__status compound-card__status--${compound.evidenceLevel === 'strong' ? 'active' : 'research'}" style="font-size:10px;">
            <span class="${evidenceLevelCls}">${compound.evidenceLevel.charAt(0).toUpperCase() + compound.evidenceLevel.slice(1)}</span>
          </span>
        </div>
        <p style="font-size:10px;color:var(--text-muted);font-style:italic;">Data shown for demonstration. Verify all values with authoritative sources such as ChEMBL, PubChem or DrugBank.</p>
      </div>`;

    showToast(`Viewing ${compound.name}`, 'info', 2000);
  }
}

function initCompoundExplorer() {
  const searchInput = document.getElementById('compound-search');
  if (!searchInput) return;

  // Initial render
  renderCompoundCards(COMPOUNDS);

  // Search filter
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    const filtered = COMPOUNDS.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.formulaShort.toLowerCase().includes(q) ||
      c.targets.some(t => t.toLowerCase().includes(q))
    );
    renderCompoundCards(filtered);
  });
}

// ============================================================
// MODAL SYSTEM
// ============================================================

function initModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');

  if (!overlay || !closeBtn) return;

  function closeModal() {
    overlay.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !overlay.hasAttribute('hidden')) closeModal();
  });
}

// ============================================================
// MAIN INIT
// ============================================================

function init() {
  initCanvas();
  initNav();
  initScrollReveal();
  initChat();
  initCompoundExplorer();
  initModal();

  // Initial greeting message in chat
  setTimeout(() => {
    const conv = document.getElementById('chat-conversation');
    if (!conv) return;
    const msg = document.createElement('div');
    msg.className = 'chat-msg chat-msg--ai';
    msg.innerHTML = `
      <div class="ai-response-card">
        <div class="ai-response-card__header">
          <svg width="14" height="14" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="4" fill="var(--accent-primary)"/>
            <circle cx="18" cy="6" r="2" fill="var(--accent-teal)" opacity="0.8"/>
            <circle cx="30" cy="18" r="2" fill="var(--accent-teal)" opacity="0.8"/>
            <circle cx="6" cy="18" r="2" fill="var(--accent-teal)" opacity="0.8"/>
            <circle cx="18" cy="30" r="2" fill="var(--accent-teal)" opacity="0.8"/>
          </svg>
          <span class="ai-response-card__label">NOXORA BIO Research Assistant</span>
        </div>
        <div class="ai-response-card__body">
          <div class="ai-synthesis-text">
            Welcome to <strong>NOXORA BIO</strong> — Evidence-Grounded Intelligence for Biomedical Research.
            <br/><br/>
            Ask me about diseases, compounds, mechanisms, or biomedical research findings. I'll synthesize evidence from biomedical sources and show you exactly where the information comes from.
            <br/><br/>
            <span style="color:var(--accent-warning);font-weight:600;font-size:var(--text-xs);">⚠ DEMO MODE:</span> <span style="font-size:var(--text-xs);color:var(--text-muted);">Responses use simulated data. Not medical advice.</span>
          </div>
        </div>
      </div>`;
    conv.appendChild(msg);
  }, 300);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
