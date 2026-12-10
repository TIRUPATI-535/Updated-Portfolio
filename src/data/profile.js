// ============================================================================
//  👋  PERSONAL DATA — filled from Tirupati Kundagir's resume.
//  Everything shown on the site comes from this file. Look for "TODO" markers
//  for details that were not in the resume.
// ============================================================================

export const profile = {
  // ---- Basic identity ----
  name: "Tirupati Kundagir",
  // Roles shown with the typing animation in the hero section:
  titles: [
    "Aspiring Data Analyst",
    "Python & SQL Enthusiast",
    "Power BI Developer",
    "Machine Learning Enthusiast",
  ],
  location: "Chh. Sambhajinagar, Maharashtra, India", // TODO: change to your city if different
  email: "Kundagir535@gmail.com",
  phone: "+91 9404835807",
  // Web3Forms access key — contact form messages are delivered to the email above.
  web3formsKey: "a4bfe14b-d6af-4298-a385-7b40d77d7472",
  resumeUrl: `${import.meta.env.BASE_URL}resumes/Tirupati-Kundagir-Data-Analyst.pdf`,
  photo: `${import.meta.env.BASE_URL}profile.jpg`,

  // ---- Social links ----
  socials: {
    github: "https://github.com/TIRUPATI-535",
    linkedin: "https://www.linkedin.com/in/tirupati-kundagir-238bb7326",
    twitter: "",
  },
  githubUsername: "TIRUPATI-535",

  // ---- Hero tagline & objective ----
  tagline:
    "Aspiring Data Analyst turning raw data into meaningful insights with Python, SQL, Power BI & Machine Learning.",
  objective:
    "Aspiring Data Analyst pursuing a B.Tech in Artificial Intelligence and Data Science, with knowledge of Python, SQL, Power BI and MS Excel, and skilled in machine learning, data preprocessing, data cleaning, data analysis and data visualization to extract meaningful insights. Seeking a Data Analyst role to apply predictive analytics skills and contribute to data-driven decision making.",
};

// ---- About section ----
export const about = {
  intro:
    "I'm an aspiring Data Analyst pursuing my B.Tech in Artificial Intelligence & Data Science. I enjoy cleaning, exploring and visualizing data to uncover insights that support better business decisions.",
  highlights: [
    {
      title: "Data Analysis & EDA",
      text: "Data cleaning, preprocessing and exploratory analysis to find trends and patterns.",
    },
    {
      title: "Python & SQL",
      text: "Data handling with pandas & NumPy, and SQL queries for business insights.",
    },
    {
      title: "Power BI Dashboards",
      text: "Interactive dashboards and reports that make insights easy to understand.",
    },
    {
      title: "Machine Learning",
      text: "Built a KNN heart-disease prediction model with 90% accuracy using scikit-learn.",
    },
  ],
  // Quick stats shown as counters
  stats: [
    { label: "Model Accuracy", value: "90%" },
    { label: "Diploma Aggregate", value: "85.66%" },
    { label: "Projects Built", value: "2+" },
    { label: "Certifications", value: "2" },
  ],
};

// ---- Skills (value = proficiency % for the progress bar) ----
// TODO: adjust the percentages to match your own comfort level.
export const skills = [
  {
    category: "Programming",
    items: [
      { name: "Python", value: 85 },
      { name: "SQL", value: 82 },
    ],
  },
  {
    category: "Data Analysis & Visualization",
    items: [
      { name: "Data Cleaning & Preprocessing", value: 85 },
      { name: "EDA", value: 85 },
      { name: "Data Visualization", value: 82 },
      { name: "Statistics", value: 75 },
    ],
  },
  {
    category: "Machine Learning & AI",
    items: [
      { name: "Machine Learning", value: 80 },
      { name: "scikit-learn", value: 80 },
      { name: "Deep Learning", value: 65 },
      { name: "TensorFlow", value: 60 },
    ],
  },
  {
    category: "Libraries",
    items: [
      { name: "pandas", value: 88 },
      { name: "NumPy", value: 85 },
      { name: "Matplotlib", value: 80 },
      { name: "Seaborn", value: 80 },
    ],
  },
  {
    category: "BI & Reporting",
    items: [
      { name: "Power BI Dashboards", value: 85 },
      { name: "MS Excel", value: 85 },
      { name: "Reporting", value: 80 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Jupyter Notebook", value: 88 },
      { name: "MySQL", value: 82 },
    ],
  },
];

// ---- Projects ----
export const projects = [
  {
    name: "Amazon Sales & Customer Behavior Analysis",
    problem:
      "Understand customer behavior, product performance and sales trends on Amazon to support data-driven business decisions.",
    dataset: "Amazon sales data.", // TODO: add dataset size / source
    tech: ["Python", "SQL", "Power BI", "pandas", "EDA"],
    features: [
      "Python — data cleaning & exploratory data analysis",
      "SQL — queries to extract business insights",
      "Power BI — interactive dashboard & visualization",
    ],
    results: "End-to-end analytics project with an interactive Power BI dashboard.",
    impact: "Generated business insights on customers, products and sales for data-driven decisions.",
    image: "",
    github: "https://github.com/TIRUPATI-535", // TODO: link the exact repo
    demo: "",
  },
  {
    name: "Heart Disease Prediction (ML)",
    problem: "Predict heart disease in patients early using their medical data.",
    dataset: "Patient health records.", // TODO: add dataset name / size
    tech: ["Python", "scikit-learn", "KNN", "pandas"],
    features: [
      "Handled missing values and performed feature selection",
      "Applied feature scaling to improve model accuracy",
      "Evaluated with standard classification metrics",
    ],
    results: "Achieved 90% accuracy with a KNN-based model.",
    impact: "Supports early identification of patients at risk of heart disease.",
    image: "",
    github: "https://github.com/TIRUPATI-535", // TODO: link the exact repo
    demo: "",
  },
];

// ---- Certifications ----
export const certifications = [
  {
    name: "Industrial Training in Python",
    issuer: "CCA-Techno Private Ltd.",
    year: "", // TODO: add year
  },
  {
    name: "Data Analytics with Python",
    issuer: "NPTEL",
    year: "", // TODO: add year
  },
];

// ---- Education timeline ----
export const education = [
  {
    degree: "B.Tech in Artificial Intelligence & Data Science",
    org: "CSMSS Chh. Shahu College of Engineering, Chh. Sambhajinagar",
    period: "2025 — 2028",
    points: ["Study of AI, Machine Learning, Data Science and Analytics."],
  },
  {
    degree: "Diploma in Computer Science (Polytechnic)",
    org: "Shivaji Polytechnic Institute, Parbhani",
    period: "2022 — 2025", // TODO: confirm years
    points: ["Aggregate: 85.66%."],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    org: "Punyashlok Ahilyadevi Holkar Vidyalaya, Rani Sawargaon",
    period: "2022",
    points: ["Percentage: 87.40%."],
  },
];

// ---- Achievements ----
export const achievements = [
  "Built a KNN heart-disease prediction model with 90% accuracy.",
  "Developed an end-to-end Amazon sales analytics project with Python, SQL & Power BI.",
  "Completed Diploma in Computer Science with 85.66% aggregate.",
  "Certified in Data Analytics with Python (NPTEL).",
];

// ---- Blog (future articles) ----
export const blog = [
  { title: "Python Tutorials for Data Science", tag: "Python", excerpt: "Practical Python tips for cleaning and analyzing data.", date: "Coming soon" },
  { title: "SQL Queries Every Analyst Should Know", tag: "SQL", excerpt: "Joins, window functions, and aggregations explained simply.", date: "Coming soon" },
  { title: "How I Hit 98% Accuracy on a Real ML Project", tag: "ML", excerpt: "Feature engineering and evaluation lessons from my addiction-prediction POC.", date: "Coming soon" },
  { title: "My Data Science Roadmap", tag: "Career", excerpt: "The exact path I'm following to become a Data Scientist.", date: "Coming soon" },
  { title: "Generative AI Trends Worth Watching", tag: "AI", excerpt: "Emerging trends shaping the future of AI and analytics.", date: "Coming soon" },
];
