/**
 * Netlify Serverless Function: Bennie the Cat Private Art Generator Proxy
 *
 * Calls Josie's private Cloudflare Workers AI FLUX.1 Schnell Worker
 * (bennie-art-generator.josiemmorris1.workers.dev) after verifying the
 * signed-in Supabase bennie_owner JWT so anonymous visitors cannot burn
 * daily Workers AI neurons.
 */

async function verifyOwnerJwt(authHeader) {
  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseKey =
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return {
      ok: false,
      status: 503,
      message: "Supabase owner authentication is not configured on the server.",
    };
  }
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { ok: false, status: 401, message: "Sign in as Bennie Owner in Master Studio first." };
  }
  const resp = await fetch(`${supabaseUrl.replace(/\/$/, "")}/auth/v1/user`, {
    headers: {
      apikey: supabaseKey,
      Authorization: authHeader,
    },
  });
  if (!resp.ok) {
    return { ok: false, status: 401, message: "Owner session expired — please sign in again." };
  }
  const user = await resp.json();
  if (user?.app_metadata?.role !== "bennie_owner") {
    return { ok: false, status: 403, message: "Only the bennie_owner account may generate book art." };
  }
  return { ok: true };
}

export async function handler(event) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed. Use POST." }),
    };
  }

  const authCheck = await verifyOwnerJwt(
    event.headers?.authorization || event.headers?.Authorization
  );
  if (!authCheck.ok) {
    return {
      statusCode: authCheck.status,
      headers,
      body: JSON.stringify({ error: authCheck.message }),
    };
  }

  const workerUrl =
    process.env.BENNIE_ART_WORKER_URL || "https://bennie-art-generator.josiemmorris1.workers.dev";
  const workerToken = process.env.BENNIE_ART_WORKER_TOKEN;
  if (!workerToken) {
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({
        error: "BENNIE_ART_WORKER_TOKEN is not configured on Netlify yet.",
      }),
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Invalid JSON request body." }),
    };
  }

  const MAX_PROMPT_LENGTH = 800;
  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || prompt.length < 6) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: "Please enter a scene description (at least 6 characters)." }),
    };
  }
  if (prompt.length > MAX_PROMPT_LENGTH) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        error: `Scene description must be ${MAX_PROMPT_LENGTH} characters or fewer (received ${prompt.length}).`,
      }),
    };
  }

  const steps = Math.min(8, Math.max(4, Number(body.steps) || 6));

  try {
    const resp = await fetch(workerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${workerToken}`,
      },
      body: JSON.stringify({ prompt, steps }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.ok || !data?.image) {
      return {
        statusCode: resp.status >= 400 ? resp.status : 502,
        headers,
        body: JSON.stringify({
          error: data?.error || "Art generator worker returned an error.",
        }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        ok: true,
        image: data.image,
        mimeType: data.mimeType || "image/jpeg",
        model: data.model || "@cf/black-forest-labs/flux-2-klein-9b",
      }),
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({
        error: err instanceof Error ? err.message : "Unable to reach Bennie Art Generator worker.",
      }),
    };
  }
}
