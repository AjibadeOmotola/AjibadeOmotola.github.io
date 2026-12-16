import "server-only";
import { cacheLife } from "next/cache";
import { supabaseConfig } from "./env";
import { FALLBACK_PROJECTS, HIDDEN_IDS, type Project } from "./projects";

/**
 * Reads projects from Supabase (read-only, anon key, server-side).
 * Cached for about a minute so edits made in the admin page show up quickly.
 */
export async function getProjects(): Promise<{ projects: Project[]; fromDb: boolean }> {
  "use cache";
  cacheLife("minutes");

  const cfg = supabaseConfig();
  if (!cfg) return { projects: FALLBACK_PROJECTS, fromDb: false };

  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/projects?select=id,title,description,tools,github_link,file_url&order=id.asc`,
      { headers: { apikey: cfg.anonKey, Authorization: `Bearer ${cfg.anonKey}` } },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = ((await res.json()) as Project[]).filter((p) => !HIDDEN_IDS.has(p.id));
    return rows.length
      ? { projects: rows, fromDb: true }
      : { projects: FALLBACK_PROJECTS, fromDb: false };
  } catch (err) {
    console.error("Could not load projects from Supabase:", err);
    return { projects: FALLBACK_PROJECTS, fromDb: false };
  }
}
