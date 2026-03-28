// ═══════════════════════════════════════════════
// Skills Data — used by Skills section & Hero
// ═══════════════════════════════════════════════

export const techStack = [
  "Python",
  "SQL",
  "Power BI",
  "SSIS",
  "Apache Airflow",
  "Docker",
  "pandas",
  "SQL Server",
  "Git",
  "pytest",
];

export const pipelineStages = [
  {
    stage: "Extract",
    label: "Sources & Extraction",
    icon: "Database",
    description: "Connexion aux sources, lecture de données brutes",
    tools: ["SQL Server", "CSV / Flat Files", "pyodbc", "SQLAlchemy"],
  },
  {
    stage: "Transform",
    label: "Nettoyage & Transformation",
    icon: "Workflow",
    description: "Validation, nettoyage, modélisation dimensionnelle",
    tools: ["Python", "pandas", "Star Schema", "SCD Type 2"],
  },
  {
    stage: "Load",
    label: "Chargement & Stockage",
    icon: "Server",
    description: "Chargement incrémentiel, upsert, intégrité référentielle",
    tools: ["SQL Server DWH", "DDL / DML", "Indexation", "SSIS"],
  },
  {
    stage: "Orchestrate",
    label: "Orchestration & Qualité",
    icon: "Settings",
    description: "Scheduling, monitoring, tests automatisés",
    tools: ["Apache Airflow", "Docker", "pytest", "Git / GitHub"],
  },
  {
    stage: "Visualize",
    label: "Analyse & Décision",
    icon: "BarChart3",
    description: "Dashboards, KPIs, reporting orienté métier",
    tools: ["Power BI", "KPI & Reporting", "Google Analytics", "Data Storytelling"],
  },
];

export const coreTech = [
  { name: "Python", category: "Langage", strength: "principal" },
  { name: "SQL", category: "Langage", strength: "principal" },
  { name: "pandas", category: "Librairie", strength: "principal" },
  { name: "SQL Server", category: "Base de données", strength: "principal" },
  { name: "Apache Airflow", category: "Orchestration", strength: "principal" },
  { name: "Power BI", category: "Visualisation", strength: "courant" },
  { name: "Docker", category: "DevOps", strength: "courant" },
  { name: "SSIS", category: "ETL", strength: "courant" },
  { name: "Git", category: "Versioning", strength: "courant" },
  { name: "pytest", category: "Testing", strength: "courant" },
];

// Legacy export — kept for backward compatibility
export const skillCategories = [
  {
    title: "ETL & Data Engineering",
    icon: "Database",
    skills: [
      { name: "Python", level: 85 },
      { name: "SQL", level: 90 },
      { name: "SSIS", level: 70 },
      { name: "Pipelines ETL", level: 85 },
      { name: "Data Modeling", level: 80 },
      { name: "SCD Type 2", level: 80 },
    ],
  },
  {
    title: "Data & Analytics",
    icon: "BarChart3",
    skills: [
      { name: "Power BI", level: 75 },
      { name: "pandas", level: 85 },
      { name: "Data Cleaning", level: 90 },
      { name: "KPI & Reporting", level: 80 },
      { name: "Star Schema", level: 85 },
      { name: "Google Analytics", level: 70 },
    ],
  },
  {
    title: "Bases de données",
    icon: "Server",
    skills: [
      { name: "SQL Server", level: 85 },
      { name: "SQLAlchemy", level: 80 },
      { name: "DDL / DML", level: 85 },
      { name: "Indexation", level: 70 },
      { name: "pyodbc", level: 75 },
    ],
  },
  {
    title: "Outils & DevOps",
    icon: "Settings",
    skills: [
      { name: "Apache Airflow", level: 75 },
      { name: "Docker", level: 70 },
      { name: "Git / GitHub", level: 80 },
      { name: "pytest", level: 75 },
      { name: "WSL / Linux", level: 70 },
    ],
  },
];