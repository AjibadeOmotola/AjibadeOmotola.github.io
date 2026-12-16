// All static copy for the site lives here. Edit this file to update the text.

export const person = {
  name: "Ajibade Omotola Islamiat",
  firstName: "Ajibade",
  lastName: "Omotola Islamiat",
  shortName: "Ajibade Omotola",
  role: "Data Analyst",
  location: "Lagos, Nigeria",
  email: "omotolaniayinke863@gmail.com",
  linkedin: "https://www.linkedin.com/in/omotola-ajibade-70552135a",
  github: "https://github.com/AjibadeOmotola",
  githubHandle: "AjibadeOmotola",
  cv: "/Ajibade_Omotola_Islamiat_CV.pdf",
  alumniOf: "Kwara State University",
  availability: "Open to Data Analyst roles · Remote, hybrid or on-site",
};

export const hero = {
  headline: "I turn messy data into decisions.",
  intro:
    "From complex SQL queries to interactive Power BI dashboards, I help organisations see what their data is actually saying, and act on it.",
};

export const about = {
  paragraphs: [
    "I'm a Data Analyst based in Lagos, Nigeria, with hands-on professional experience turning complex, messy data into clear stories that drive real business decisions.",
    "My work spans the full analytics lifecycle: collecting and cleaning raw datasets, writing optimised SQL queries, building DAX-powered Power BI dashboards, and presenting findings to stakeholders in a way that's easy to understand and act on.",
    "My projects cover sales dashboards in Excel, Power BI and Tableau, relational database design in SQL, data cleaning, and exploratory analysis and machine learning in Python, always starting from the business question.",
    "I'm detail-oriented, collaborative, and passionate about using data as a tool for better decision-making. Currently open to full-time, contract, and remote roles.",
  ],
  details: [
    { key: "role", label: "Data Analyst", sub: "Othello Institute of Technology · Mar 2025 – Feb 2026" },
    { key: "education", label: "BSc Entrepreneurship", sub: "Kwara State University · Nov 2024" },
    { key: "location", label: "Lagos, Nigeria", sub: "Open to remote & hybrid roles" },
    { key: "languages", label: "English · Yoruba", sub: "Professional · Native" },
  ],
};

export const timeline = [
  {
    date: "Mar 2025 – Feb 2026",
    title: "Data Analyst",
    org: "Othello Institute of Technology · Lagos, Nigeria",
    kind: "work",
    text: "Developed interactive Power BI dashboards and KPI reports to improve visibility into business performance. Queried, cleaned, transformed and analysed datasets using SQL and Python (Pandas) to identify trends and generate insights, and presented findings through dashboards and reports. Best Graduating Student award, 2025, in the institute's data analytics training.",
  },
  {
    date: "Completed Jul 2026",
    title: "National Youth Service Corps (NYSC)",
    org: "Lagos, Nigeria",
    kind: "service",
    text: "Completed the one-year national service programme.",
  },
  {
    date: "2024 – 2025",
    title: "Data Analytics Certification",
    org: "Othello Institute of Technology",
    kind: "cert",
    text: "Completed the Data Analytics course at Othello Institute of Technology and received the Best Graduating Student award (2025).",
  },
  {
    date: "Graduated Nov 2024",
    title: "BSc Entrepreneurship",
    org: "Kwara State University · Nigeria",
    kind: "education",
    text: "Studied business strategy, market analysis, and entrepreneurial thinking: skills that directly inform how I approach data problems with a business-first mindset.",
  },
] as const;

export const skillGroups = [
  { title: "Data analysis & querying", items: ["SQL", "MySQL", "Excel", "Google Sheets"] },
  { title: "Data visualisation", items: ["Power BI", "DAX", "Tableau", "Excel Charts"] },
  { title: "Spreadsheets & reporting", items: ["Power Query", "Pivot Tables", "VLOOKUP"] },
  { title: "Excel functions", items: ["IF / SUMIF", "SUMIFS", "AVERAGEIFS", "COUNTIFS", "LEFT / RIGHT / MID", "TRIM / PROPER"] },
  { title: "Programming", items: ["Python (Pandas)", "Machine Learning", "NLP", "HTML", "CSS"] },
  { title: "Core competencies", items: ["Data Cleaning", "KPI Tracking", "Dashboard Design", "Data Storytelling", "Database Design"] },
];

export const tools = [
  { name: "Power BI", icon: "chart" },
  { name: "SQL / MySQL", icon: "database" },
  { name: "Microsoft Excel", icon: "sheet" },
  { name: "Tableau", icon: "trend" },
  { name: "DAX", icon: "sigma" },
  { name: "Power Query", icon: "refresh" },
  { name: "Google Sheets", icon: "table" },
  { name: "Python (Pandas)", icon: "code" },
  { name: "Microsoft Office", icon: "briefcase" },
  { name: "HTML / CSS", icon: "globe" },
] as const;

export const certifications = [
  { name: "Data Analytics", issuer: "Othello Institute of Technology" },
];

export const opportunityTypes = [
  "Full-time role",
  "Contract / freelance",
  "Remote role",
  "Collaboration",
  "Just saying hello",
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
