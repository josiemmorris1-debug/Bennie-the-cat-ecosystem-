/// <reference types="vite/client" />

export interface SupabaseConfigStatus {
  configured: boolean;
  url: string | null;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;

export function getSupabaseConfigStatus(): SupabaseConfigStatus {
  const configured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
  return {
    configured,
    url: configured ? SUPABASE_URL! : null,
  };
}

export async function checkSupabaseConnection(): Promise<{
  ok: boolean;
  message: string;
}> {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    return {
      ok: false,
      message: "Local browser autosave active (Supabase env keys not yet configured).",
    };
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/bennie_books?select=book_number&limit=1`,
      {
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        },
      }
    );
    if (!res.ok) {
      return {
        ok: false,
        message: `Supabase reachable but returned HTTP ${res.status} — verify migration 001_bennie_ecosystem.sql is applied.`,
      };
    }
    return {
      ok: true,
      message: "Connected to live Supabase database (bennie_books verified).",
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Could not reach Supabase.",
    };
  }
}
