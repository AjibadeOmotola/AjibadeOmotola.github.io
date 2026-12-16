"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseConfig } from "../env";

let client: SupabaseClient | null = null;

/** Browser Supabase client for the admin page (auth + storage). */
export function getBrowserSupabase(): SupabaseClient {
  if (!client) {
    const { url, anonKey } = requireSupabaseConfig();
    client = createClient(url, anonKey);
  }
  return client;
}

export const PROJECT_FILES_BUCKET = "project-files";
