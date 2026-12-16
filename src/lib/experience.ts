import { timeline } from "@/content/site";

/** A work-experience row from the Supabase `experiences` table. */
export type Experience = {
  id: number;
  title: string;
  org: string;
  date_label: string;
  description: string;
  sort_order: number;
};

/** Used when Supabase isn't configured or can't be reached: the work entries in site.ts. */
export const FALLBACK_EXPERIENCE: Experience[] = timeline
  .filter((t) => t.kind === "work")
  .map((t, i) => ({
    id: -(i + 1),
    title: t.title,
    org: t.org,
    date_label: t.date,
    description: t.text,
    sort_order: i,
  }));
