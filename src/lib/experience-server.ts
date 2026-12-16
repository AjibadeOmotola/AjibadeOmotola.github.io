import "server-only";
import { cacheLife } from "next/cache";
import { supabaseConfig } from "./env";
import { FALLBACK_EXPERIENCE, type Experience } from "./experience";

/**
 * Reads work experience from Supabase (read-only, anon key, server-side),
 * cached for about a minute like projects.
 * An empty table means "no work entries"; only a missing config or a failed
 * request (e.g. the table hasn't been created yet) falls back to site.ts.
 */
export async function getExperience(): Promise<Experience[]> {
  "use cache";
  cacheLife("minutes");

  const cfg = supabaseConfig();
  if (!cfg) return FALLBACK_EXPERIENCE;

  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/experiences?select=id,title,org,date_label,description,sort_order&order=sort_order.asc,id.desc`,
      { headers: { apikey: cfg.anonKey, Authorization: `Bearer ${cfg.anonKey}` } },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as Experience[];
  } catch (err) {
    console.error("Could not load experience from Supabase:", err);
    return FALLBACK_EXPERIENCE;
  }
}
