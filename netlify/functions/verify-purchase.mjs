import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

function resolveDownloadsDir() {
  const candidates = [
    path.join(process.cwd(), "netlify", "functions", "downloads"),
  ];
  if (typeof __dirname === "string") {
    candidates.push(path.join(__dirname, "downloads"));
  }
  if (typeof import.meta !== "undefined" && typeof import.meta.url === "string") {
    candidates.push(path.join(path.dirname(fileURLToPath(import.meta.url)), "downloads"));
  }
  for (const dir of candidates) {
    if (existsSync(dir)) return dir;
  }
  return candidates[0];
}

const DOWNLOADS_DIR = resolveDownloadsDir();

const DIGITAL_CATALOG = {
  prod_VtaLNPJ2QkJXmo: {
    productId: "prod_VtaLNPJ2QkJXmo",
    priceId: "price_1UrnAkLgdjMSslnEleKbeLTS",
    title: "Bennie Digital Printable Activity Bundle",
    filename: "bennie-printable-activity-bundle.pdf",
    description:
      "8-page print-ready pack: Official 52-Landmark Whiskerly Woods Map, Blue Bow Feelings & Breathing Chart, Character Cut-Out Cards, Sight-Word Flashcards, Young Reader Passport, Keepsake Bookplate & Cut-Out Bookmarks, and Drawing Sheet.",
    pages: 8,
  },
  prod_VtaL9ejSFT2Qic: {
    productId: "prod_VtaL9ejSFT2Qic",
    priceId: "price_1UrnAlLgdjMSslnENDMDWLKk",
    title: "Bennie Digital Coloring & Story Book (Book 001)",
    filename: "bennie-digital-coloring-story-book.pdf",
    description:
      "Complete 24-page golden-watercolor edition of Book 001 (Bennie and the Lost Toy) with 3 companion stories, 2 Paws Pages, and the 5-page Whiskerly Woods Route Atlas.",
    pages: 24,
  },
  prod_VtaLB42jIuy3YF: {
    productId: "prod_VtaLB42jIuy3YF",
    priceId: "price_1UrnAmLgdjMSslnEIyofONrY",
    title: "Bennie Interactive Learning Pack",
    filename: "bennie-interactive-learning-pack.pdf",
    description:
      "6-page early-reader kit: Sight-Word Sound Wall, Phonics Word Builder, Blue Bow SEL Journal, Story Sequencing Map & 20-Star Reading Chart.",
    pages: 6,
  },
};

const BY_PRICE_ID = Object.fromEntries(
  Object.values(DIGITAL_CATALOG).map((item) => [item.priceId, item])
);

const SESSION_ID_RE = /^cs_(live|test)_[A-Za-z0-9_]{8,120}$/;

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "private, no-store",
    },
    body: JSON.stringify(payload),
  };
}

export async function handler(event) {
  if (event.httpMethod !== "GET") {
    return jsonResponse(405, { ok: false, message: "Method not allowed" });
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    return jsonResponse(503, {
      ok: false,
      needsStripeKey: true,
      message:
        "Digital download verification is almost ready — add STRIPE_SECRET_KEY (restricted read-only key with Checkout Sessions: Read) in Netlify Environment Variables.",
    });
  }

  const params = event.queryStringParameters || {};
  const sessionId = (params.session_id || "").trim();
  const downloadProductId = (params.download || "").trim();

  if (!SESSION_ID_RE.test(sessionId)) {
    return jsonResponse(400, {
      ok: false,
      message: "Missing or invalid Stripe Checkout session_id.",
    });
  }

  try {
    const stripeUrl = `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(
      sessionId
    )}?expand[]=line_items.data.price.product`;

    const resp = await fetch(stripeUrl, {
      headers: {
        Authorization: `Bearer ${stripeKey}`,
      },
    });

    if (!resp.ok) {
      return jsonResponse(resp.status === 404 ? 404 : 502, {
        ok: false,
        message:
          resp.status === 404
            ? "We could not find that Stripe Checkout session. Please double-check your receipt link."
            : "Could not verify payment with Stripe right now. Please refresh in a moment.",
      });
    }

    const session = await resp.json();
    if (session.payment_status !== "paid") {
      return jsonResponse(402, {
        ok: false,
        paymentStatus: session.payment_status || "unpaid",
        message:
          "Your payment is still processing. Please wait a few seconds and click Refresh Verification.",
      });
    }

    const lineItems = Array.isArray(session?.line_items?.data)
      ? session.line_items.data
      : [];

    const matched = [];
    const seen = new Set();
    for (const li of lineItems) {
      const productObj = li?.price?.product;
      const productId = typeof productObj === "string" ? productObj : productObj?.id;
      const priceId = li?.price?.id;
      const item =
        (productId && DIGITAL_CATALOG[productId]) || (priceId && BY_PRICE_ID[priceId]);
      if (item && !seen.has(item.productId)) {
        seen.add(item.productId);
        matched.push(item);
      }
    }

    if (matched.length === 0) {
      return jsonResponse(404, {
        ok: false,
        message:
          "Payment succeeded, but no matching Bennie digital product was found on this session.",
      });
    }

    if (downloadProductId) {
      const target = matched.find((item) => item.productId === downloadProductId);
      if (!target) {
        return jsonResponse(403, {
          ok: false,
          message: "That product is not included in this paid checkout session.",
        });
      }

      const filePath = path.join(DOWNLOADS_DIR, target.filename);
      const pdfBytes = await readFile(filePath);
      return {
        statusCode: 200,
        isBase64Encoded: true,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${target.filename}"`,
          "Cache-Control": "private, no-store",
        },
        body: pdfBytes.toString("base64"),
      };
    }

    return jsonResponse(200, {
      ok: true,
      customerName: session?.customer_details?.name || null,
      customerEmail: session?.customer_details?.email || null,
      amountTotal: typeof session?.amount_total === "number" ? session.amount_total : null,
      currency: (session?.currency || "usd").toUpperCase(),
      items: matched,
    });
  } catch (err) {
    return jsonResponse(500, {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to verify purchase.",
    });
  }
}
