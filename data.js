/**
 * Site Content Data
 * =================
 * Edit this file to update projects, publications, skills, and timeline
 * without touching the HTML structure.
 *
 * Note: This file is for reference/future use. Currently, content is
 * embedded in index.html for simplicity and GitHub Pages compatibility.
 * To use this data dynamically, you would need to add JavaScript to
 * render the content from these objects.
 */

const SITE_DATA = {

  // ==========================================================================
  // Profile Information
  // ==========================================================================
  profile: {
    name: "Alexander Markowitz",
    title: "PhD",
    role: "Director of Clinical Data Science",
    affiliation: "Children's Hospital Los Angeles / Keck School of Medicine of USC",
    location: "Los Angeles, CA",
    email: "alexmarkowitz@icloud.com",
    tagline: "Building AI systems that improve pediatric diagnostics",
    description: "I lead clinical data science for the Center for Personalized Medicine at Children's Hospital Los Angeles and serve as an Assistant Professor at the Keck School of Medicine of USC, focusing on translational informatics, digital pathology, and pediatric precision medicine.",
    domains: [
      "AI/ML",
      "Digital Pathology",
      "Genomics",
      "Methylation Analysis",
      "Pediatric Oncology"
    ],
    links: {
      cv: "CV%20-%20Markowitz.pdf",
      linkedin: "https://www.linkedin.com/in/alexander-markowitz-phd-0063351b/",
      scholar: "https://scholar.google.com/citations?user=w7_8C10AAAAJ&hl=en",
      github: "https://github.com/alex-markowitz"
    }
  },

  // ==========================================================================
  // Timeline / Journey
  // ==========================================================================
  timeline: [
    {
      title: "Director of Clinical Data Science",
      organization: "Center for Personalized Medicine, Children's Hospital Los Angeles",
      description: "Leading clinical data science, translational informatics, and scalable data systems for pediatric precision medicine",
      current: true
    },
    {
      title: "Assistant Professor of Clinical Pathology",
      organization: "Keck School of Medicine of USC",
      description: "Dual appointment in Pathology and Laboratory Medicine and Population and Public Health Sciences",
      current: true
    },
    {
      title: "Postdoctoral Fellow",
      organization: "UCLA",
      description: "Cancer data science and biomedical research with Dr. Paul Boutros"
    },
    {
      title: "Ph.D. in Neuroscience",
      organization: "University of Southern California",
      description: "Patch-clamp electrophysiology and biophysics with Dr. Radha Kalluri"
    }
  ],

  // ==========================================================================
  // Projects
  // ==========================================================================
  projects: [
    {
      title: "Methylation Array Analysis (MAA) Pipeline",
      tags: ["Methylation", "ML Pipeline", "Clinical"],
      problem: "Manual classification of CNS tumors is time-consuming and inconsistent across institutions.",
      solution: "Developed an automated pipeline leveraging machine learning for classifying over 100 cancer types based on DNA methylation patterns, now used in clinical workflows at CHLA.",
      role: "Lead developer and clinical integration",
      links: [
        { label: "Preprint", url: "https://www.medrxiv.org/content/10.1101/2024.01.25.24301176v1", type: "paper" }
      ]
    },
    {
      title: "Classiflow: Promotion-Gated Clinical AI",
      tags: ["Clinical AI", "MLOps", "Model Governance"],
      problem: "Clinical machine-learning models require reproducible validation, transparent versioning, and safeguards before they can support patient-facing workflows.",
      solution: "A promotion-gated framework for versioned multimodal models, with governed evaluation and explicit quality controls between research, validation, and clinical integration.",
      role: "Clinical data science and model governance"
    },
    {
      title: "Biophysical Encoding of Sound Intensity",
      tags: ["Neuroscience", "Biophysics", "Electrophysiology"],
      problem: "The mechanisms by which auditory neurons encode sound intensity across a wide dynamic range were poorly understood.",
      solution: "Characterized how variations in neuronal biophysics contribute to auditory intensity coding through patch-clamp electrophysiology.",
      role: "Lead researcher (PhD thesis)",
      links: [
        { label: "Paper (eLife)", url: "https://elifesciences.org/articles/55378", type: "paper" }
      ]
    }
  ],

  // ==========================================================================
  // Publications
  // ==========================================================================
  publications: [
    {
      year: 2026,
      title: "Metabolic and molecular correlates of medulloblastoma: Identification of molecular groups using in vivo 1H-MR spectroscopy",
      authors: "Tamrazi B, Markowitz AL, Margol AS, Nelson MD, Krieger MD, Snuderl M, Ji J, Cen SY, Cotter J, Blüml S",
      journal: "Neuro-Oncology",
      url: "https://doi.org/10.1093/neuonc/noag101"
    },
    {
      year: 2025,
      title: "Genome-wide cfDNA fragmentation patterns in cerebrospinal fluid informs medulloblastoma subtypes",
      authors: "Markowitz AL, Munugula C, Christodoulou E, Ji J, Xu L, Cotter JA, Yellapantula V",
      journal: "npj Precision Oncology",
      url: "https://www.nature.com/articles/s41698-025-01067-5"
    },
    {
      year: 2025,
      title: "CNS methylation classifiers may misclassify normal developing cerebellar cortex as medulloblastoma",
      authors: "Cotter JA, Markowitz AL, Castaneda E, Yen C, Ostrow G, Hawes D, Ji J",
      journal: "Acta Neuropathologica",
      url: "https://link.springer.com/article/10.1007/s00401-025-02907-1"
    },
    {
      year: 2025,
      title: "Concurrent copy number variant analysis improves diagnostic yield in a diverse cohort of pediatric patients undergoing clinical constitutional exome sequencing",
      authors: "Hahn E, Dharmadhikari AV, Markowitz AL, et al.",
      journal: "npj Genomic Medicine",
      url: "https://pubmed.ncbi.nlm.nih.gov/39984494/"
    },
    {
      year: 2024,
      title: "iSubGen generates integrative disease subtypes by pairwise similarity assessment",
      authors: "Fox NS, Tian M, Markowitz AL, Haider S, Li CH, Boutros PC",
      journal: "Cell Reports Methods",
      url: "https://pubmed.ncbi.nlm.nih.gov/39447572/"
    }
  ],

  // ==========================================================================
  // Research Focus Areas
  // ==========================================================================
  researchAreas: [
    {
      title: "Clinical AI/ML",
      description: "Developing production-grade ML systems for clinical diagnostics"
    },
    {
      title: "Digital Pathology",
      description: "Computational analysis of histopathology images"
    },
    {
      title: "Genomics",
      description: "Methylation analysis, variant calling, and molecular classification"
    },
    {
      title: "Pediatric Oncology",
      description: "Improving diagnostic precision for childhood cancers"
    }
  ],

  // ==========================================================================
  // Skills
  // ==========================================================================
  skills: {
    "Machine Learning": [
      "TensorFlow / PyTorch",
      "Scikit-learn",
      "XGBoost / LightGBM",
      "Deep Learning",
      "Model Deployment"
    ],
    "Bioinformatics": [
      "Nextflow / Snakemake",
      "GATK / BWA",
      "Methylation (minfi, sesame)",
      "DRAGEN",
      "Variant Analysis"
    ],
    "Cloud & DevOps": [
      "AWS / GCP",
      "Docker / Singularity",
      "Git / GitHub Actions",
      "Linux / Bash",
      "HPC (Slurm)"
    ],
    "Languages": [
      "Python",
      "R / Bioconductor",
      "SQL",
      "Bash",
      "JavaScript"
    ]
  }

};

// Export for use in other scripts (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_DATA;
}
