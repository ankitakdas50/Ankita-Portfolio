import { basePath } from "@/lib/site";

export const personal = {
  name: "Ankita Das",
  title: "Aspiring Data Analyst",
  tagline: "SQL · Power BI · Advanced Excel",
  location: "Marathalli, Bengaluru 560037",
  phone: "+91 8260025690",
  email: "ankitakds5@gmail.com",
  linkedin: "https://linkedin.com/in/ankita-das",
  github: "https://github.com/ankitakdas50",
  resumeFile: `${basePath}/Ankita_Das_Data_Analyst_Resume.pdf`,
};

export const summary =
  "Detail-oriented B.Tech graduate with hands-on training in SQL, Power BI, and Advanced Excel through a structured Data Analytics program. Skilled in data cleaning, data transformation, and dashboard development to translate raw datasets into clear, actionable business insights. Comfortable writing SQL queries for data extraction and using Power BI for interactive data visualization and reporting. Quick learner with strong analytical thinking and communication skills, seeking an entry-level Data Analyst role to apply statistical analysis and business intelligence skills toward measurable business impact.";

export const heroLines = [
  "Transforming Data into Actionable Insights",
  "Data Analyst | SQL | Power BI | Advanced Excel",
  "Building Data-Driven Solutions",
];

export const stats = [
  { label: "Projects Completed", value: 5, suffix: "+" },
  { label: "Certifications", value: 1, suffix: "" },
  { label: "Core Skills", value: 12, suffix: "+" },
  { label: "Datasets Analyzed", value: 8, suffix: "+" },
];

export type SkillCategory = {
  category: string;
  icon: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming & Query Languages",
    icon: "Code2",
    skills: [
      { name: "SQL (Joins, Aggregations, Subqueries)", level: 80 },
      { name: "Window Functions (basics)", level: 60 },
    ],
  },
  {
    category: "Databases",
    icon: "Database",
    skills: [
      { name: "Oracle 21c", level: 75 },
      { name: "MySQL fundamentals", level: 65 },
    ],
  },
  {
    category: "Data Visualization & BI",
    icon: "BarChart3",
    skills: [
      { name: "Power BI Dashboards", level: 85 },
      { name: "DAX (basics)", level: 60 },
      { name: "Data Modeling", level: 70 },
      { name: "KPI Reporting", level: 80 },
    ],
  },
  {
    category: "Spreadsheets & Reporting",
    icon: "Sheet",
    skills: [
      { name: "Advanced Excel (Pivot Tables)", level: 85 },
      { name: "VLOOKUP / XLOOKUP", level: 80 },
      { name: "Conditional Formatting", level: 75 },
      { name: "Google Sheets", level: 70 },
    ],
  },
  {
    category: "Core Analyst Skills",
    icon: "LineChart",
    skills: [
      { name: "Data Cleaning & Transformation", level: 85 },
      { name: "Exploratory Data Analysis (EDA)", level: 75 },
      { name: "Stakeholder Reporting", level: 70 },
    ],
  },
  {
    category: "Other Tools",
    icon: "Wrench",
    skills: [
      { name: "MS Word / PowerPoint", level: 85 },
      { name: "Windows OS", level: 90 },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  tag: string;
  tools: string;
  overview: string;
  problem: string;
  dataset: string;
  toolsUsed: string[];
  process: string[];
  insights: string[];
  impact: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "sales-performance-dashboard",
    title: "Sales & Business Performance Dashboard",
    tag: "Power BI · Training Project",
    tools: "Power BI",
    overview:
      "An interactive Power BI dashboard built on a sample sales dataset to track revenue, regional performance, and product-level trends for business stakeholders.",
    problem:
      "Raw sales transaction data was scattered across tables with no unified view, making it difficult to monitor performance at a glance or drill into specific regions and products.",
    dataset: "Sample multi-table sales dataset (orders, products, regions, customers).",
    toolsUsed: ["Power BI", "DAX", "Data Modeling"],
    process: [
      "Imported and modeled relationships between orders, products, and regional tables.",
      "Built KPI cards and bar / line / trend visuals for at-a-glance monitoring.",
      "Applied cross-filtering and drill-down for regional and product-level analysis.",
      "Structured the report layout for non-technical stakeholders.",
    ],
    insights: [
      "Identified top-performing regions and product categories by revenue contribution.",
      "Surfaced month-over-month trend lines to flag seasonal dips and spikes.",
    ],
    impact:
      "Reduced time-to-insight for sales performance review by consolidating scattered data into a single interactive, drill-down dashboard.",
  },
  {
    slug: "sql-data-querying-reporting",
    title: "Data Querying & Reporting using SQL",
    tag: "SQL · Oracle 21c · Training Project",
    tools: "SQL, Oracle 21c",
    overview:
      "A series of SQL exercises against a relational database to extract, filter, and aggregate data for business-style analysis questions.",
    problem:
      "Structured datasets required precise extraction and aggregation to answer specific business questions reliably and repeatably.",
    dataset: "Relational database hosted on Oracle 21c with multiple linked tables.",
    toolsUsed: ["SQL", "Oracle 21c", "Joins & Subqueries"],
    process: [
      "Wrote queries using joins, grouping, and subqueries to answer business-style questions.",
      "Performed data cleaning and validation checks to improve dataset reliability.",
      "Practiced aggregation functions and window-function basics for trend analysis.",
    ],
    insights: [
      "Validated and cleaned inconsistent records prior to analysis, improving result accuracy.",
      "Produced reusable query patterns for common reporting questions (top-N, period comparisons).",
    ],
    impact:
      "Built a reliable, query-driven workflow for extracting trustworthy answers from structured data sources.",
  },
  {
    slug: "advanced-excel-reporting",
    title: "Data Analysis & Reporting using Advanced Excel",
    tag: "MS Excel · Advanced Excel · Training Project",
    tools: "MS Excel, Advanced Excel",
    overview:
      "Used Pivot Tables, VLOOKUP/XLOOKUP, and conditional formatting to organize raw data into structured, decision-ready reports.",
    problem:
      "Unstructured raw data needed to be summarized into clear views that highlight trends without requiring technical interpretation.",
    dataset: "Structured tabular datasets exported for offline analysis.",
    toolsUsed: ["MS Excel", "Pivot Tables", "VLOOKUP/XLOOKUP", "Conditional Formatting"],
    process: [
      "Organized raw data using Pivot Tables for multi-dimensional summarization.",
      "Used VLOOKUP/XLOOKUP to merge and cross-reference data from multiple sheets.",
      "Applied conditional formatting to visually flag outliers and key trends.",
      "Built summary charts to support quick interpretation of findings.",
    ],
    insights: [
      "Highlighted key trends and outliers directly within the spreadsheet view for fast review.",
      "Created reusable summary templates for recurring reporting needs.",
    ],
    impact:
      "Enabled faster, self-serve interpretation of dataset findings without needing a BI tool.",
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  meta: string;
  period: string;
};

export const education: EducationItem[] = [
  {
    degree: "B.Tech, Electronics & Telecommunication Engineering",
    institution: "Satyasai Engineering College, Balasore (BPUT)",
    meta: "CGPA: 7.9",
    period: "2025",
  },
  {
    degree: "Diploma, Electronics & Telecommunication Engineering",
    institution: "Government Polytechnic, Balasore (SCTE&VT, Odisha)",
    meta: "78%",
    period: "2022",
  },
  {
    degree: "10th Standard",
    institution: "Nigamananda High School (BSE)",
    meta: "85%",
    period: "2017",
  },
];

export const academicProjects = [
  {
    title: "IoT-Based Smart Irrigation System",
    tag: "Major Project · Team of 4",
    description:
      "Designed a sensor-based system to automate irrigation decisions using real-time data inputs, contributing to data collection and team coordination.",
  },
  {
    title: "Wireless 5G Technology",
    tag: "Minor Project · Team of 6",
    description:
      "Researched and presented findings on 5G network architecture and applications as part of a collaborative team project.",
  },
];

export const certifications = [
  {
    title: "Data Analytics Training",
    issuer: "Besant Technologies, Bengaluru",
    description:
      "Modules covered: Advanced Excel, SQL, Power BI - with applied exercises in data cleaning, querying, and dashboard building.",
    link: "#",
  },
];

export const achievements = [
  {
    title: "Structured Data Analytics Training",
    description: "Completed an intensive, hands-on data analytics program covering SQL, Power BI, and Advanced Excel.",
  },
  {
    title: "Major IoT Project Lead Contributor",
    description: "Contributed to data collection and team coordination for a 4-member smart irrigation system project.",
  },
  {
    title: "5G Research Presentation",
    description: "Presented research findings on 5G network architecture to a panel as part of a collaborative team.",
  },
];

export const additionalInfo = {
  languages: ["English", "Hindi", "Odia"],
  strengths: [
    "Quick learner",
    "Adaptable to new tools and technologies",
    "Strong written and verbal communication",
  ],
};

export const dashboards = [
  { name: "Sales & Business Performance", tool: "Power BI", type: "Interactive Dashboard" },
  { name: "Regional Revenue Drilldown", tool: "Power BI", type: "KPI Report" },
  { name: "SQL Query Analysis", tool: "Oracle 21c / SQL", type: "Query Reports" },
  { name: "Excel Pivot Summary", tool: "Advanced Excel", type: "Pivot Report" },
];
