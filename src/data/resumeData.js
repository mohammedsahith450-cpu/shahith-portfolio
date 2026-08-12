// Single source of truth for all personal/professional content on the site.
// Every field here is taken directly from the resume or from verified project
// pages. Nothing in this file should be invented — if a value is unknown,
// it is left as null/empty and the UI shows a clearly marked placeholder.

export const personalInfo = {
  name: "Mohammed Sahith S",
  title: "Data Analytics",
  headline: "Engineering Student — AI & Data Science",
  location: "Kumbakonam, India",
  email: "mohammedsahith450@gmail.com",
  phone: "7845227057",
  github: "https://github.com/mohammedsahith450-cpu",
  linkedin: null, // not provided — Contact section hides this until supplied
  summary:
    "Engineering student specializing in AI & Data Science with strong analytical, problem-solving, and technical skills. Passionate about using data-driven insights to solve real-world problems.",
};

// Categorized using only skills listed on the resume — no additions.
// Categories with no matching resume skill (e.g. a dedicated ML/DS or Tools
// category) are intentionally omitted rather than padded.
export const skills = {
  Programming: ["Python Programming"],
  Databases: ["SQL Database Management"],
  "Data Analytics": [
    "Data Analytics",
    "Exploratory Data Analysis",
    "ETL Processes",
    "Data Integrity Management",
    "Key Performance Indicator Reporting",
  ],
  Visualization: ["Data Visualization", "Dashboard Development"],
  "Professional Skills": [
    "Cross-Functional Collaboration",
    "Problem Solving",
    "Analytical Thinking",
  ],
};

export const experience = [
  {
    id: "ecommerce-site",
    role: "E-commerce Site — Product & Listing Support",
    company: "Mayilathurai, Tamil Nadu",
    duration: "Dec 2025 – Jan 2026",
    points: [
      "Uploaded and managed product listings with accurate descriptions, pricing, and stock updates.",
      "Optimized product titles and categories to improve search visibility and customer navigation.",
      "Edited and standardized product images for professional website presentation.",
      "Identified and corrected listing errors, ensuring smooth website operations.",
      "Recognized for strong performance and requested by the owner to continue providing online support for product management and updates.",
    ],
  },
  {
    id: "vdart-academy",
    role: "Data Analytics Intern",
    company: "VDart Academy, Tiruchirapalli",
    duration: "Sep 2025 – Feb 2026",
    points: [
      "Completed hands-on training in data analytics concepts and tools.",
      "Worked on data processing, analysis, and interpretation tasks.",
      "Gained experience handling real-world datasets and deriving insights.",
      "Collaborated with peers and mentors to solve analytical problems.",
    ],
  },
];

export const education = [
  {
    id: "dsu",
    degree: "B.Tech, CSE (AI & DS)",
    institution: "Dhanalakshmi Srinivasan University, Trichy",
    duration: "2023 – 2027",
  },
  {
    id: "hsc",
    degree: "Higher Secondary",
    institution: "Good Luck Matriculation Higher Secondary School, Srikandapuram",
    duration: "2022 – 2023",
  },
];

// Every project below is a real, live, verified project. Summaries and
// feature lists were taken directly from each project's live demo page.
// Tech stack chips are included only where the page explicitly states them.
export const projects = [
  {
    id: "predictive-modeling-mla",
    name: "Predictive Modeling Using Machine Learning",
    summary:
      "Interactive predictive modeling simulator comparing Linear Regression, Decision Tree, and Random Forest.",
    features: [
      "Model accuracy, confusion matrix, and ROC curve for each algorithm",
      "Feature importance scoring across models",
      "Training accuracy over epochs chart",
      "Model comparison bar chart and classification report",
      "\"Retrain with new random split\" control for live re-evaluation",
    ],
    stack: [], // not explicitly listed on the page — omitted rather than guessed
    liveUrl: "https://mohammedsahith450-cpu.github.io/predictive-modeling-mla/",
    githubUrl: null,
  },
  {
    id: "sales-analytics-dashboard",
    name: "Sales Analytics Dashboard",
    summary: null, // page content could not be verified — placeholder until provided
    features: [],
    stack: [],
    liveUrl: "https://mohammedsahith450-cpu.github.io/sales-analytics-dashboard/",
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: "real-world-data-science",
    name: "Real-World Domain Analysis",
    summary:
      "End-to-end data analysis and machine learning across three domains — Finance, Retail, and Healthcare.",
    metrics: [
      { label: "Synthetic Records", value: "15K+" },
      { label: "ML Models Trained", value: "9" },
      { label: "Best Accuracy", value: "96.2%" },
    ],
    features: [
      "Finance: 5-year stock trend, volatility, and correlation analysis for 3 synthetic companies",
      "Retail: RFM customer segmentation and churn analysis across 8,500 orders",
      "Health: 30-day readmission risk modeling across 4,200 patient records",
      "Per-domain model comparison across Linear Regression, Decision Tree, and Random Forest",
    ],
    stack: ["Python", "pandas", "scikit-learn", "matplotlib", "seaborn", "Chart.js"],
    liveUrl: "https://mohammedsahith450-cpu.github.io/real-world-data-science/",
    githubUrl: null,
  },
  {
    id: "eda-student-performance",
    name: "EDA Mission Control — Student Performance",
    summary:
      "Exploratory data analysis dashboard for a student performance dataset (395 records, 5 variables).",
    features: [
      "Gender vs. score by subject, and score by parental education breakdowns",
      "Score distribution histograms for Math, Reading, and Writing",
      "Score by lunch type and by test-prep course completion",
      "3×3 correlation heatmap and Math-vs-Reading scatter plot (r = 0.82)",
      "Auto-generated analysis report with copy/download",
    ],
    stack: [],
    liveUrl: "https://mohammedsahith450-cpu.github.io/eda-student-performance/",
    githubUrl: null,
  },
];

export const certifications = []; // none listed on the resume — section hidden in nav

export const resumeFile = {
  // Place your resume PDF at public/resume.pdf in your project.
  // This path is what the "Download Resume" button links to.
  path: "/resume.pdf",
};
