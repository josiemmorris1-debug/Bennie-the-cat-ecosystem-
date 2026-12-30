/**
 * Netlify Serverless Function: BENNIE-AOS-001 LLM Story Prose Worker
 *
 * Accepts a canon-locked AutonomousBookPackage from Master Studio and enhances
 * its 6-page Main Story + 3x3 Short Stories with bespoke children's storybook prose
 * using either OPENAI_API_KEY or ANTHROPIC_API_KEY configured in Netlify env vars.
 *
 * Security: Requires a verified Supabase owner JWT (app_metadata.role === 'bennie_owner')
 * when SUPABASE_URL + SUPABASE_PUBLISHABLE_KEY are configured, so anonymous visitors
 * cannot burn LLM credits.
 */

const SYSTEM_PROMPT = `You are Story Spark and Little Tales, the official children's storybook writers for Bennie the Cat Media Co. (Josie M. Morris).
Follow the Bennie the Cat Books Bible strictly:
- Bennie is a black tuxedo cat (she/her) with one centered sparkly sky-blue bow and a gold pendant necklace.
- NO-RED RULE: Never use harsh red words (bright red, crimson, scarlet, blood red). Use warm honey-gold, soft amber, sky-blue, sage green, lavender, and warm terracotta tones.
- Ages 4-8 read-aloud rhythm: 2-4 warm, joyful, vivid sentences per page.
- Keep every page's exact pageNumber, section, locationId, and artAsset unchanged.
- Honor the book's exact central title plot, Magical Blue Bow emotional expression, and named cast/locations.
Return ONLY valid JSON: { "pages": [ { "pageNumber": number, "heading": string, "bodyText": string } ] } for the story pages provided.`;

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
      message:
        "Supabase owner authentication is not configured on the server (set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY).",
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
    return { ok: false, status: 403, message: "Only the bennie_owner account may invoke the LLM worker." };
  }
  return { ok: true };
}

async function callOpenAi(userPrompt) {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const resp = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
    }),
  });
  if (!resp.ok) {
    throw new Error(`OpenAI API error (${resp.status})`);
  }
  const data = await resp.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty OpenAI response");
  return { provider: "openai", model, parsed: JSON.parse(content) };
}

async function callAnthropic(userPrompt) {
  const model = process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-latest";
  const resp = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  if (!resp.ok) {
    throw new Error(`Anthropic API error (${resp.status})`);
  }
  const data = await resp.json();
  const text = data?.content?.[0]?.text || "";
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) throw new Error("Anthropic response did not contain JSON");
  return { provider: "anthropic", model, parsed: JSON.parse(match[0]) };
}

async function callGemini(userPrompt) {
  const modelsToTry = process.env.GEMINI_MODEL
    ? [process.env.GEMINI_MODEL]
    : ["gemini-3.5-flash", "gemini-3.5-flash-lite"];

  let lastStatus = 500;
  for (const model of modelsToTry) {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.7,
            responseMimeType: "application/json",
          },
        }),
      }
    );
    if (!resp.ok) {
      lastStatus = resp.status;
      if (resp.status === 404 || resp.status === 503) {
        continue;
      }
      throw new Error(`Gemini API error (${resp.status})`);
    }
    const data = await resp.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const text = parts
      .filter((part) => !part?.thought && typeof part?.text === "string")
      .map((part) => part.text)
      .join("");
    if (!text) throw new Error("Empty Gemini response");
    try {
      return { provider: "gemini", model, parsed: JSON.parse(text) };
    } catch {
      const match = text.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("Gemini response did not contain JSON");
      return { provider: "gemini", model, parsed: JSON.parse(match[0]) };
    }
  }
  throw new Error(`Gemini API error (${lastStatus})`);
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: false, message: "Method not allowed" }),
    };
  }

  const authCheck = await verifyOwnerJwt(
    event.headers?.authorization || event.headers?.Authorization
  );
  if (!authCheck.ok) {
    return {
      statusCode: authCheck.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: false, message: authCheck.message }),
    };
  }

  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasOpenAi = Boolean(process.env.OPENAI_API_KEY);
  const hasAnthropic = Boolean(process.env.ANTHROPIC_API_KEY);
  if (!hasGemini && !hasOpenAi && !hasAnthropic) {
    return {
      statusCode: 503,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ok: false,
        needsApiKey: true,
        message:
          "No LLM API key configured yet. Add GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY in Netlify Environment Variables to enable bespoke AI prose generation.",
      }),
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const pkg = body.package;
    if (!pkg || !Array.isArray(pkg.pages) || pkg.pages.length !== 24) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ok: false, message: "Invalid 24-page book package." }),
      };
    }

    const storyPages = pkg.pages.filter((p) =>
      ["Main Story", "Short Story 1", "Short Story 2", "Short Story 3"].includes(p.section)
    );

    const userPrompt = JSON.stringify({
      bookCode: pkg.bookCode,
      title: pkg.title,
      theme: pkg.theme,
      emotion: pkg.emotion?.emotion,
      blueBowExpression: pkg.emotion?.blueBowExpression,
      affirmation: pkg.emotion?.affirmation,
      cast: pkg.cast,
      storyPages: storyPages.map((p) => ({
        pageNumber: p.pageNumber,
        section: p.section,
        locationId: p.locationId,
        heading: p.heading,
        draftBodyText: p.bodyText,
      })),
    });

    const result = hasGemini
      ? await callGemini(userPrompt)
      : hasOpenAi
        ? await callOpenAi(userPrompt)
        : await callAnthropic(userPrompt);

    const allowedStoryPageNums = new Set(storyPages.map((p) => p.pageNumber));
    const updates = Array.isArray(result.parsed?.pages) ? result.parsed.pages : [];
    const byNum = new Map(
      updates
        .filter((u) => allowedStoryPageNums.has(Number(u.pageNumber)))
        .map((u) => [Number(u.pageNumber), u])
    );
    const updatedPages = pkg.pages.map((p) => {
      if (!allowedStoryPageNums.has(p.pageNumber)) {
        return p;
      }
      const hit = byNum.get(p.pageNumber);
      if (!hit || typeof hit.bodyText !== "string" || hit.bodyText.trim().length < 20) {
        return p;
      }
      return {
        ...p,
        heading: typeof hit.heading === "string" && hit.heading.trim() ? hit.heading.trim() : p.heading,
        bodyText: hit.bodyText.trim(),
      };
    });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ok: true,
        provider: result.provider,
        model: result.model,
        pages: updatedPages,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ok: false,
        message: err instanceof Error ? err.message : "LLM generation failed",
      }),
    };
  }
}
