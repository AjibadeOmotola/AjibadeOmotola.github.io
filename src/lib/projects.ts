export type Project = {
  id: number;
  title: string;
  description: string;
  tools: string;
  github_link: string;
  file_url: string;
};

export type ToolKey = "excel" | "powerbi" | "sql" | "python" | "tableau" | "other";

export const FILTERS = ["All", "Excel", "SQL", "Power BI", "Python", "Tableau"] as const;
export type Filter = (typeof FILTERS)[number];

/** Project IDs shown first (in this order). Change them to feature different projects. */
export const FEATURED_IDS = [60, 61, 77, 83, 90, 101, 107, 110];

/** IDs never shown on the public site. */
export const HIDDEN_IDS = new Set([66]);

const GH = "AjibadeOmotola/";
const mk = (
  id: number,
  title: string,
  description: string,
  tools: string,
  repo: string,
  file: string,
): Project => ({
  id,
  title,
  description,
  tools,
  github_link: `https://github.com/${GH}${repo}/blob/main/${file}`,
  file_url: `https://raw.githubusercontent.com/${GH}${repo}/main/${file}`,
});

/** Used only if the database can't be reached. */
export const FALLBACK_PROJECTS: Project[] = [
  mk(60, "Coca-Cola Sales Analysis & Dashboard", "Analysed Coca-Cola sales data to identify the top profitable region. Built a Pivot Table analysis and interactive Excel dashboard for KPI tracking.", "Excel, Pivot Tables, Dashboard", "EXCEL_PROJECTS", "Coca_Cola%20Sales%20Dataset%20-%20Pivot%20Table.xlsx"),
  mk(61, "HP Nigeria Sales Dashboard", "Built a full Excel data visualization dashboard using HP Nigeria sales data to track sales performance, trends, and KPIs across regions.", "Excel, Data Visualization, Dashboard", "EXCEL_PROJECTS", "Excel%20Dashboard%20Checkpoint%20Data%20Visualization%20-%20HP%20Nigeria%20Sales%20Data.xlsx"),
  mk(77, "US Sales Dashboard", "Built an interactive Power BI dashboard analysing US sales performance across regions, products, and time periods.", "Power BI, DAX", "POWER-BI_PROJECTS", "us%20dashboard.pbix"),
  mk(83, "Pizza Sales Analytics Dashboard", "Built a Power BI dashboard analysing pizza sales data to identify top-selling items, peak hours, and revenue trends.", "Power BI, DAX", "POWER-BI_PROJECTS", "PIZZA%20SALES%20ANALYTIC.pbix"),
  mk(90, "Window Functions & Subquery Practices", "Practiced advanced SQL window functions and subqueries to perform ranking, running totals, and comparative analysis.", "SQL", "SQL_PROJECTS", "Windows%20Function%20%26%20subquery%20Practices.sql"),
  mk(101, "Google Play Store Market Analysis", "Analysed Google Play Store app data using Python to uncover market trends, ratings patterns, and category performance.", "Python, Pandas", "PYTHON_PROJECTS", "Google_PlayStore_Analysis_Omotola_Ajibade.ipynb"),
  mk(107, "Customer Segmentation (K-Means)", "Applied K-Means clustering in Python to segment customers into distinct groups based on behaviour and demographics.", "Python, Machine Learning", "PYTHON_PROJECTS", "Customer_Segmentation_EDA_Omotola_Ajibade_%281%29.ipynb"),
  mk(110, "Super Store Sales Dashboard", "Designed a Tableau dashboard analysing Super Store sales data across regions, categories, and time periods.", "Tableau", "TABLEAU_PROJECTS", "Super%20Store%20Sales%20Data.twbx"),
];

/** Only allow http(s) links through to href attributes. */
export const safeUrl = (u?: string | null) => (/^https?:\/\//i.test(u ?? "") ? u! : "");

/** Build the GitHub link from the file's own address so wrong links in the database can't break it. */
export function githubUrl(p: Project): string {
  const m = /^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/main\/(.+)$/.exec(
    p.file_url || "",
  );
  return m ? `https://github.com/${m[1]}/${m[2]}/blob/main/${m[3]}` : p.github_link;
}

/**
 * Viewer URL for a project file, or null when it can only be downloaded.
 * - Excel / CSV / Word / PowerPoint → Microsoft Office Online viewer
 * - Jupyter notebooks (.ipynb)      → nbviewer.org
 * - SQL / Python / plain text       → open file directly
 * - Power BI (.pbix) / zip / pdf    → null (download only)
 */
export function viewerUrl(fileUrl?: string | null): string | null {
  if (!fileUrl) return null;

  // GitHub blob URLs → raw URLs so the viewers can fetch the file directly.
  if (fileUrl.includes("github.com") && fileUrl.includes("/blob/")) {
    fileUrl = fileUrl.replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/");
  }

  // Some stored URLs are already percent-encoded; decode first, then encode exactly once.
  let normalized = fileUrl;
  try {
    normalized = decodeURIComponent(fileUrl);
  } catch {
    /* already a plain URL */
  }

  const lower = normalized.toLowerCase();
  const encoded = encodeURIComponent(normalized);

  if (/\.(xlsx|xls|csv|docx|pptx)(\?|$)/.test(lower)) {
    return `https://view.officeapps.live.com/op/view.aspx?src=${encoded}`;
  }
  if (/\.ipynb(\?|$)/.test(lower)) {
    return `https://nbviewer.org/urls/${normalized.replace(/^https?:\/\//, "")}`;
  }
  if (/\.(sql|py|txt|md)(\?|$)/.test(lower)) {
    return normalized;
  }
  return null;
}

export function matchesFilter(p: Project, filter: Filter): boolean {
  if (filter === "All") return true;
  return (p.tools || "").toLowerCase().includes(filter.toLowerCase());
}

export function toolMeta(tools: string): { key: ToolKey; label: string } {
  const t = (tools || "").toLowerCase();
  if (t.includes("excel")) return { key: "excel", label: "Excel" };
  if (t.includes("power bi")) return { key: "powerbi", label: "Power BI" };
  if (t.includes("sql")) return { key: "sql", label: "SQL" };
  if (t.includes("python")) return { key: "python", label: "Python" };
  if (t.includes("tableau")) return { key: "tableau", label: "Tableau" };
  return { key: "other", label: (tools || "Project").split(",")[0].trim() };
}

export function filterKey(f: Filter): ToolKey | null {
  return f === "All" ? null : toolMeta(f).key;
}

export const splitTools = (tools: string) =>
  (tools || "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
