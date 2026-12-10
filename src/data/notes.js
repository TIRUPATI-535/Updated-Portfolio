// ============================================================================
//  📚  GYAANVAULT — Data Analytics & Data Science notes (single source of truth)
//  Interview-ready notes prepared by Tirupati Kundagir (B.Tech AI & Data Science).
//
//  The entire /notes UI is generated from THIS file. To add a subject, copy one
//  subject object, drop its PDF in /public/study-material/ and point `url` to it
//  with the sm("<file>.pdf") helper. Each notes PDF ends with interview
//  questions; the "Interview Prep" tab opens a questions-only PDF.
// ============================================================================

// Shorthand for a file in /public/study-material/.
export const sm = (file) => ({ available: true, url: `${import.meta.env?.BASE_URL ?? "/"}study-material/${file}` });

// Every subject gets the same resource shape.
function resources(overrides = {}) {
  const empty = { available: false, url: "" };
  return {
    notes: { ...empty, ...overrides.notes },
    interviewPrep: { ...empty, ...overrides.interviewPrep },
  };
}

// Resource types shown as filter chips and as tabs on each subject card.
export const RESOURCE_TYPES = [
  { key: "notes", label: "Notes" },
  { key: "interviewPrep", label: "Interview Prep" },
];

// Helper for subjects whose notes + interview PDFs follow the same file naming.
const pair = (base) =>
  resources({ notes: sm(`${base}-Notes.pdf`), interviewPrep: sm(`${base}-Interview-Questions.pdf`) });

// Groups are rendered as collapsible sections (slug = deep link /notes/<slug>).
export const semesters = [
  {
    id: 1,
    slug: "data-analytics",
    title: "Data Analytics",
    subjects: [
      {
        code: "SQL",
        title: "SQL — 100 Interview Questions",
        type: "core",
        tags: ["Joins", "Keys & Constraints", "Subqueries", "CTE", "Window Functions", "Indexing", "Transactions", "Query Optimization"],
        resources: resources({
          notes: sm("SQL-Interview-Questions.pdf"),
          interviewPrep: sm("SQL-Interview-Questions.pdf"),
        }),
      },
      {
        code: "PY",
        title: "Python for Data Analysis",
        type: "core",
        tags: ["Data Structures", "Functions", "OOP", "NumPy", "pandas", "Data Cleaning", "Matplotlib", "Seaborn", "EDA"],
        resources: pair("Python-for-Data-Analysis"),
      },
      {
        code: "XL",
        title: "MS Excel for Data Analysis",
        type: "core",
        tags: ["Formulas", "XLOOKUP", "INDEX-MATCH", "Pivot Tables", "Data Cleaning", "Power Query", "Dashboards"],
        resources: pair("MS-Excel-for-Data-Analysis"),
      },
      {
        code: "PBI",
        title: "Power BI for Data Analysis",
        type: "core",
        tags: ["Power Query", "Data Modelling", "Star Schema", "DAX", "CALCULATE", "Time Intelligence", "RLS"],
        resources: pair("Power-BI-for-Data-Analysis"),
      },
      {
        code: "TAB",
        title: "Tableau for Data Visualization",
        type: "core",
        tags: ["Dimensions & Measures", "Joins & Blending", "LOD Expressions", "Filters", "Parameters", "Dashboards"],
        resources: pair("Tableau-for-Data-Visualization"),
      },
      {
        code: "STAT",
        title: "Statistics and Probability",
        type: "core",
        tags: ["Central Tendency", "Dispersion", "Probability", "Bayes' Theorem", "Distributions", "Hypothesis Testing", "Correlation"],
        resources: pair("Statistics-and-Probability"),
      },
    ],
  },
  {
    id: 2,
    slug: "data-science",
    title: "Data Science",
    subjects: [
      {
        code: "ML",
        title: "Machine Learning",
        type: "core",
        tags: ["Supervised", "Unsupervised", "Preprocessing", "KNN", "Random Forest", "XGBoost", "Overfitting", "Evaluation Metrics"],
        resources: pair("Machine-Learning"),
      },
      {
        code: "DL",
        title: "Deep Learning",
        type: "core",
        tags: ["Neural Networks", "Backpropagation", "Activation Functions", "Optimisers", "CNN", "RNN & LSTM", "Transformers"],
        resources: pair("Deep-Learning"),
      },
    ],
  },
];

export const TYPE_BADGES = {
  core: { label: "Core", className: "bg-brand-500/15 text-brand-300 border-brand-400/30" },
  elective: { label: "Elective", className: "bg-accent/15 text-accent border-accent/30" },
  lab: { label: "Lab", className: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30" },
};
