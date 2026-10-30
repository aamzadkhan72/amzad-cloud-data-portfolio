import resumeAsset from "@/assets/resume.pdf.asset.json";

/**
 * Single source of truth for portfolio content.
 * Any value set to `null` renders as a visible placeholder on the site
 * until Amzad confirms the real detail. Never fill these with guesses.
 */

export const profile = {
  name: "Amzad Khan",
  initials: "AK",
  role: "Azure Data Engineer",
  headline: "Building Scalable Data Pipelines with Microsoft Azure.",
  /** e.g. "amzad@example.com" */
  email: "aamzadkhan72@gmail.com" as string | null,
  /** e.g. "Hyderabad, India" */
  location: null as string | null,
  /** e.g. "https://github.com/your-handle" */
  githubUrl: null as string | null,
  /** e.g. "https://www.linkedin.com/in/your-handle" */
  linkedinUrl: "https://www.linkedin.com/in/amzad-khan-patan" as string | null,
  /** Put the PDF in /public and set e.g. "/Amzad-Khan-Resume.pdf" */
  resumeUrl: resumeAsset.url as string | null,
};

export const about = {
  short:
    "Entry-level Azure Data Engineer who builds reliable, well-structured data pipelines on Microsoft Azure — from raw ingestion to clean, query-ready tables.",
  paragraphs: [
    "I'm an entry-level Azure Data Engineer focused on designing and building reliable data pipelines on Microsoft Azure. I work with Azure Data Factory, ADLS Gen2 and Azure SQL Database to move data from raw sources into clean, structured, query-ready tables, using SQL, Python and PySpark for transformation.",
    "I enjoy the full path of a pipeline: ingesting data, organising it in the lake, transforming it with clear and testable logic, and modelling it so analysts and business teams can trust what they see.",
    "I'm building hands-on projects to deepen my skills in ETL/ELT patterns, data warehousing and data modeling, and I'm looking for an opportunity to contribute to a data team where I can learn quickly and deliver real value.",
  ],
  focus: [
    { title: "Ingestion & orchestration", text: "Pipelines and copy activities in Azure Data Factory." },
    { title: "Data lake storage", text: "Organising raw and processed data in ADLS Gen2." },
    { title: "Transformation", text: "Cleaning and shaping data with SQL, Python and PySpark." },
    { title: "Modeling & serving", text: "Warehouse-style models in Azure SQL Database." },
  ],
};

export type SkillGroup = { title: string; caption: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Azure Platform",
    caption: "Cloud services",
    skills: ["Azure Data Factory", "ADLS Gen2", "Azure SQL Database"],
  },
  {
    title: "Languages & Processing",
    caption: "Code & compute",
    skills: ["SQL", "Python", "PySpark"],
  },
  {
    title: "Data Engineering Concepts",
    caption: "Design & architecture",
    skills: ["ETL / ELT", "Data Warehousing", "Data Modeling"],
  },
];

export type ProjectStage = { step: string; tool: string; detail: string };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  stages: ProjectStage[];
  /** Details still awaiting confirmation — shown as placeholders. */
  pending: string[];
  repoUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: "retail-sales-pipeline",
    title: "Retail Sales Data Engineering Pipeline",
    summary:
      "An end-to-end pipeline that ingests retail sales data with Azure Data Factory, lands it in ADLS Gen2, transforms it with PySpark and loads analysis-ready tables into Azure SQL Database.",
    stack: ["Azure Data Factory", "ADLS Gen2", "PySpark", "Azure SQL Database"],
    stages: [
      { step: "Ingest", tool: "Azure Data Factory", detail: "Pipelines copy raw retail sales data from the source into the data lake." },
      { step: "Store", tool: "ADLS Gen2", detail: "Raw and processed data are kept in separate, organised lake zones." },
      { step: "Transform", tool: "PySpark", detail: "Raw sales records are cleaned, validated and reshaped for analysis." },
      { step: "Serve", tool: "Azure SQL Database", detail: "Curated tables are loaded for SQL querying and reporting." },
    ],
    pending: [
      "Data source & dataset size",
      "Where PySpark runs (e.g. Databricks or Synapse)",
      "Data model / table design",
      "Outcomes & learnings",
    ],
    repoUrl: null,
  },
];

/** Empty slots shown under "More projects" until real projects are added. */
export const upcomingProjectSlots = 2;

export type Education = {
  degree: string | null;
  institution: string | null;
  period: string | null;
  details: string | null;
};

export const education: Education[] = [
  { degree: "Master of Computer Applications (MCA)", institution: "Annamacharya PG College of Computer Studies", period: "2024 – 2026", details: null },
  { degree: "Bachelor of Science (Computer Science)", institution: "Sri Vaisnavi Degree College", period: "2021 – 2024", details: null },
  { degree: "Higher Secondary Education (MPC)", institution: "AP Model Junior College", period: "2019 – 2021", details: null },
];

export type Certification = {
  name: string | null;
  issuer: string | null;
  date: string | null;
  credentialUrl: string | null;
};

export const certifications: Certification[] = [
  { name: null, issuer: null, date: null, credentialUrl: null },
];
