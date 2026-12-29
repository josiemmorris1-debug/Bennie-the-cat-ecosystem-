const ALLOWED_PRODUCTS = {
  prod_VtaLNPJ2QkJXmo: {
    priceId: "price_1UrnAkLgdjMSslnEleKbeLTS",
    title: "Bennie Digital Printable Activity Bundle",
    paymentLink: "https://buy.stripe.com/3cI14o95i8Ez1Qscv3dIA00",
  },
  prod_VtaL9ejSFT2Qic: {
    priceId: "price_1UrnAlLgdjMSslnENDMDWLKk",
    title: "Bennie Digital Coloring & Story Book",
    paymentLink: "https://buy.stripe.com/fZu9AU0M9ID8eQ7aJdIA01",
  },
  prod_VtaLB42jIuy3YF: {
    priceId: "price_1UrnAmLgdjMSslnEIyofONrY",
    title: "Bennie Interactive Learning Pack",
    paymentLink: "https://buy.stripe.com/8x214ochu7AvgLm2UtdIA02",
  },
};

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

function getSafeOrigin() {
  const configured = (process.env.URL || process.env.SITE_URL || "").trim().replace(/\/+$/, "");
  if (configured && /^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(configured)) {
    return configured;
  }
  return "https://bennie-the-cat-ecosystem.netlify.app";
}

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, { ok: false, message: "Method not allowed" });
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return jsonResponse(400, { ok: false, message: "Invalid JSON body" });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0 || rawItems.length > 20) {
    return jsonResponse(400, { ok: false, message: "Your cart is empty or exceeds the item limit." });
  }

  const mergedByProduct = new Map();
  for (const item of rawItems) {
    const productId = typeof item?.productId === "string" ? item.productId.trim() : "";
    const qty = Math.min(10, Math.max(1, Math.floor(Number(item?.quantity) || 1)));
    const catalogItem = ALLOWED_PRODUCTS[productId];
    if (!catalogItem) {
      return jsonResponse(400, { ok: false, message: `Unsupported product: ${productId}` });
    }
    const prev = mergedByProduct.get(productId);
    const nextQty = Math.min(10, (prev ? prev.quantity : 0) + qty);
    mergedByProduct.set(productId, { productId, priceId: catalogItem.priceId, quantity: nextQty, catalogItem });
  }
  const lineItems = Array.from(mergedByProduct.values());

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    if (lineItems.length === 1 && lineItems[0].quantity === 1) {
      return jsonResponse(200, {
        ok: true,
        url: lineItems[0].catalogItem.paymentLink,
        mode: "payment_link_fallback",
      });
    }
    return jsonResponse(503, {
      ok: false,
      needsStripeWriteKey: true,
      message:
        "Multi-item cart checkout requires STRIPE_SECRET_KEY with Checkout Sessions: Write permission on Netlify.",
    });
  }

  const origin = getSafeOrigin();
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("automatic_tax[enabled]", "true");
  form.set("success_url", `${origin}/?purchase=success&session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/?tab=shop`);

  lineItems.forEach((item, idx) => {
    form.set(`line_items[${idx}][price]`, item.priceId);
    form.set(`line_items[${idx}][quantity]`, String(item.quantity));
  });

  if (typeof body.customerEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.customerEmail.trim())) {
    form.set("customer_email", body.customerEmail.trim());
  }

  try {
    const resp = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });
    const data = await resp.json().catch(() => null);
    if (!resp.ok || !data?.url) {
      // If a read-only restricted key was configured, fall back cleanly for single-item carts
      if (resp.status === 403 && lineItems.length === 1 && lineItems[0].quantity === 1) {
        return jsonResponse(200, {
          ok: true,
          url: lineItems[0].catalogItem.paymentLink,
          mode: "payment_link_fallback",
        });
      }
      return jsonResponse(resp.status === 403 ? 503 : 502, {
        ok: false,
        needsStripeWriteKey: resp.status === 403,
        message:
          resp.status === 403
            ? "Your current Stripe key is read-only. For multi-item cart checkout, enable Checkout Sessions: Write on STRIPE_SECRET_KEY in Netlify, or check out each item individually."
            : data?.error?.message || "Could not start Stripe Checkout right now.",
      });
    }
    return jsonResponse(200, { ok: true, url: data.url, sessionId: data.id });
  } catch {
    return jsonResponse(502, {
      ok: false,
      message: "Could not reach Stripe Checkout. Please try again in a moment.",
    });
  }
}
