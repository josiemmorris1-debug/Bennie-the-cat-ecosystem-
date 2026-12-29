/// <reference types="vite/client" />

export interface SupabaseConfigStatus {
  configured: boolean;
  url: string | null;
}

export interface SupabaseOwnerSession {
  accessToken: string;
  email: string;
  isOwnerRole: boolean;
  expiresAt: number;
}

export interface LiveBookRow {
  book_number: number;
  status: "approved" | "in-production" | "proposed" | "needs-revision";
  revision_note?: string | null;
  amazon_kdp_url?: string | null;
  stripe_checkout_url?: string | null;
}

export interface LiveApprovalRow {
  id: string;
  title: string;
  category: string;
  tier: "GREEN" | "YELLOW" | "RED";
  status: "pending-owner" | "approved" | "changes-requested";
  selected_option?: string | null;
  description: string;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY) as string | undefined;
const OWNER_SESSION_KEY = "bennie-supabase-owner-session-v1";

function baseUrl(): string | null {
  return SUPABASE_URL ? SUPABASE_URL.replace(/\/$/, "") : null;
}

export function getSupabaseConfigStatus(): SupabaseConfigStatus {
  const configured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
  return {
    configured,
    url: configured ? SUPABASE_URL! : null,
  };
}

export function getStoredOwnerSession(): SupabaseOwnerSession | null {
  try {
    const raw = window.sessionStorage.getItem(OWNER_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SupabaseOwnerSession;
    if (!parsed.accessToken || Date.now() >= parsed.expiresAt) {
      window.sessionStorage.removeItem(OWNER_SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function signOutSupabaseOwner(): void {
  try {
    window.sessionStorage.removeItem(OWNER_SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function signInSupabaseOwner(
  email: string,
  password: string
): Promise<{ ok: boolean; session?: SupabaseOwnerSession; message: string }> {
  const root = baseUrl();
  if (!root || !SUPABASE_PUBLISHABLE_KEY) {
    return { ok: false, message: "Supabase environment variables are not configured." };
  }

  try {
    const res = await fetch(`${root}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: email.trim(), password }),
    });
    const data = (await res.json()) as {
      access_token?: string;
      expires_in?: number;
      user?: { email?: string; app_metadata?: { role?: string } };
      error_description?: string;
      msg?: string;
    };
    if (!res.ok || !data.access_token) {
      return {
        ok: false,
        message: data.error_description || data.msg || `Sign-in failed (HTTP ${res.status}).`,
      };
    }

    const isOwnerRole = data.user?.app_metadata?.role === "bennie_owner";
    const session: SupabaseOwnerSession = {
      accessToken: data.access_token,
      email: data.user?.email || email.trim(),
      isOwnerRole,
      expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
    };
    try {
      window.sessionStorage.setItem(OWNER_SESSION_KEY, JSON.stringify(session));
    } catch {
      // ignore storage errors
    }
    return {
      ok: true,
      session,
      message: isOwnerRole
        ? `Signed in as Bennie Owner (${session.email}) — live database writes enabled.`
        : `Signed in as ${session.email}, but app_metadata.role is not 'bennie_owner' yet (read-only).`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Could not reach Supabase Auth.",
    };
  }
}

export async function checkSupabaseConnection(): Promise<{
  ok: boolean;
  message: string;
}> {
  const root = baseUrl();
  if (!root || !SUPABASE_PUBLISHABLE_KEY) {
    return {
      ok: false,
      message: "Local browser autosave active (Supabase env keys not yet configured).",
    };
  }

  try {
    const res = await fetch(`${root}/rest/v1/bennie_books?select=book_number&limit=1`, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      },
    });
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

export async function fetchLiveBooks(): Promise<LiveBookRow[] | null> {
  const root = baseUrl();
  if (!root || !SUPABASE_PUBLISHABLE_KEY) return null;
  try {
    const res = await fetch(
      `${root}/rest/v1/bennie_books?select=book_number,status,revision_note&order=book_number.asc&limit=250`,
      {
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        },
      }
    );
    if (!res.ok) return null;
    return (await res.json()) as LiveBookRow[];
  } catch {
    return null;
  }
}

export async function saveLiveBookStatus(
  accessToken: string,
  bookNumber: number,
  status: LiveBookRow["status"],
  revisionNote?: string
): Promise<{ ok: boolean; message: string }> {
  const root = baseUrl();
  if (!root || !SUPABASE_PUBLISHABLE_KEY) {
    return { ok: false, message: "Supabase not configured." };
  }
  try {
    const payload: Record<string, unknown> = {
      status,
      updated_at: new Date().toISOString(),
    };
    if (revisionNote !== undefined) {
      payload.revision_note = revisionNote;
    }
    const res = await fetch(`${root}/rest/v1/bennie_books?book_number=eq.${bookNumber}`, {
      method: "PATCH",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, message: `Supabase write failed (HTTP ${res.status}).` };
    }
    const updatedRows = (await res.json()) as LiveBookRow[];
    if (!Array.isArray(updatedRows) || updatedRows.length === 0) {
      return {
        ok: false,
        message: `Book ${String(bookNumber).padStart(3, "0")} was not found in Supabase (seed bennie_books first).`,
      };
    }
    return { ok: true, message: `Saved Book ${String(bookNumber).padStart(3, "0")} to Supabase.` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Network error saving to Supabase.",
    };
  }
}

export async function saveLiveBookStatusesBatch(
  accessToken: string,
  bookNumbers: number[],
  status: LiveBookRow["status"]
): Promise<{ ok: boolean; updatedCount: number; message: string }> {
  if (bookNumbers.length === 0) {
    return { ok: true, updatedCount: 0, message: "No books needed updating in Supabase." };
  }
  const root = baseUrl();
  if (!root || !SUPABASE_PUBLISHABLE_KEY) {
    return { ok: false, updatedCount: 0, message: "Supabase not configured." };
  }
  try {
    const filterList = bookNumbers.join(",");
    const res = await fetch(
      `${root}/rest/v1/bennie_books?book_number=in.(${filterList})&status=neq.in-production`,
      {
      method: "PATCH",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        status,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      return {
        ok: false,
        updatedCount: 0,
        message: `Supabase batch book sync failed (HTTP ${res.status}).`,
      };
    }
    const updatedRows = (await res.json()) as LiveBookRow[];
    const updatedCount = Array.isArray(updatedRows) ? updatedRows.length : 0;
    if (updatedCount === 0) {
      return {
        ok: false,
        updatedCount: 0,
        message: "No matching book rows found in Supabase (seed bennie_books first).",
      };
    }
    return {
      ok: true,
      updatedCount,
      message: `Synced ${updatedCount} books to "${status}" in Supabase.`,
    };
  } catch (err) {
    return {
      ok: false,
      updatedCount: 0,
      message: err instanceof Error ? err.message : "Network error syncing batch books.",
    };
  }
}

export async function upsertLiveApproval(
  accessToken: string,
  row: LiveApprovalRow
): Promise<{ ok: boolean; message: string }> {
  const root = baseUrl();
  if (!root || !SUPABASE_PUBLISHABLE_KEY) {
    return { ok: false, message: "Supabase not configured." };
  }
  try {
    const res = await fetch(`${root}/rest/v1/bennie_owner_approvals`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify({
        ...row,
        updated_at: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      return { ok: false, message: `Supabase approval sync failed (HTTP ${res.status}).` };
    }
    return { ok: true, message: `Saved ${row.id} to Supabase.` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Network error saving approval.",
    };
  }
}

export async function subscribeParentNewsletter(
  email: string,
  familyName?: string,
  source = "bookshop-free-printable-club"
): Promise<{ ok: boolean; savedToSupabase: boolean; alreadyRegistered?: boolean; message: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
    return { ok: false, savedToSupabase: false, message: "Please enter a valid email address." };
  }

  const cleanSource = source.trim().slice(0, 120) || "bookshop-free-printable-club";

  const root = baseUrl();
  if (root && SUPABASE_PUBLISHABLE_KEY) {
    try {
      const res = await fetch(`${root}/rest/v1/bennie_newsletter_subscribers`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          email: cleanEmail,
          family_name: familyName?.trim() || null,
          source: cleanSource,
          status: "pending_confirmation",
        }),
      });
      if (res.ok || res.status === 409) {
        return {
          ok: true,
          savedToSupabase: true,
          alreadyRegistered: res.status === 409,
          message:
            "Thanks! Your request to join Bennie's Free Printable Family Club has been received (pending email confirmation).",
        };
      }
    } catch {
      // fall through to local save
    }
  }

  try {
    const key = "bennie-newsletter-local-v1";
    const existing = JSON.parse(window.localStorage.getItem(key) || "[]") as string[];
    if (!existing.includes(cleanEmail)) {
      window.localStorage.setItem(key, JSON.stringify([...existing, cleanEmail]));
    }
  } catch {
    // ignore storage errors
  }

  return {
    ok: true,
    savedToSupabase: false,
    message:
      "Welcome to Bennie's Free Printable Family Club! (Apply migration 002 in Supabase to sync signups to cloud.)",
  };
}
