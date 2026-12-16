// Central access to environment variables.
// NEXT_PUBLIC_* values must be read with literal `process.env.NAME` so Next.js
// can inline them into client bundles; keep that form here.

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env.local and fill it in.`,
    );
  }
  return value;
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://omotola-portfolio.vercel.app";

/** Supabase config, or null when not configured (the site then uses its fallback project list). */
export function supabaseConfig(): { url: string; anonKey: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && anonKey ? { url, anonKey } : null;
}

/** Same as supabaseConfig, but throws a clear error when missing (admin needs it). */
export function requireSupabaseConfig() {
  return {
    url: required("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL),
    anonKey: required(
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    ),
  };
}

/** Server-only: never import this into a client component. */
export function formspreeFormId(): string {
  return required("FORMSPREE_FORM_ID", process.env.FORMSPREE_FORM_ID);
}
