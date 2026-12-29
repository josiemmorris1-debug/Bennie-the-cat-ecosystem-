# Real digital shopping cart + "My Library" (Phase 1 of BTC-COMMERCE-001)

## Intent and why

Today's bookshop (`BookshopAndAuthor.tsx`) sells 3 digital products through 3
separate static Stripe Payment Links — a customer who wants more than one
product has to complete 2–3 separate checkouts, and there is no way to
return later and re-download a past purchase except by keeping the original
Stripe receipt link. This is the first concrete slice of the larger
BTC-COMMERCE-001 "one website, one customer account, one shopping cart"
plan (relayed from another session, 2026-12-29), scoped down to what the
owner approved as the starting point: a real multi-item cart for the
existing 3 digital products, plus a simple, password-free way to find past
purchases again. Physical books, Lulu Direct, memberships, merchandise, and
the owner dashboard are explicitly out of scope for this slice.

## Goals

- One cart: a customer can add any combination of the 3 existing digital
  products and pay for all of them in a single Stripe checkout.
- A customer can come back later, enter the email they paid with, and see
  their past digital purchases with working download links — no password,
  no new account system.
- Reuse what's already live: the existing `STRIPE_SECRET_KEY`, existing
  Stripe products/prices, and the existing download-serving pattern in
  `verify-purchase.mjs`.

## Non-goals

- Physical books / Amazon KDP / Lulu Direct checkout.
- Memberships, subscriptions, merchandise, personalized books.
- New digital products beyond the existing 3.
- A real owner-facing order dashboard (the existing `OrderEnginePanel` stays
  a simulator for now).
- Passwords, login sessions, or any auth beyond "the email you paid with."

## Anti-goals

- A build that lets one visitor enumerate or see another customer's email
  or purchase history.
- A build that requires the owner to create a new vendor account (Lulu,
  etc.) before this phase can ship.

## Constraints

- No email-sending integration exists in this repo today, so "My Library"
  cannot use a magic-link email flow in this phase — access is by typing
  the purchase email directly, matched server-side. This is the same trust
  level as a lost-receipt lookup, not a security boundary; it must not leak
  whether an email has orders (mirrors the existing newsletter-signup
  anti-enumeration pattern in `002_newsletter_and_bookshop.sql`).
- Supabase anon key cannot be used for this table: order rows must only be
  written by server code that has verified payment with Stripe, never
  directly by the browser. This requires a new `SUPABASE_SERVICE_ROLE_KEY`
  Netlify environment variable (server-side only, never shipped to the
  browser bundle).
- Must keep working with zero Stripe webhook configured (none exists
  today) — order recording piggybacks on the existing poll-based
  `verify-purchase.mjs` flow instead of requiring a new webhook endpoint.

## Approaches considered

1. **Dynamic Stripe Checkout Session, cart built client-side, order
   recorded in Supabase at verification time (chosen).** A new Netlify
   function builds a Checkout Session with whatever line items are in the
   cart at the moment of checkout; the existing verify step gains a
   side-effect that persists the order once Stripe confirms it's paid.
   Trade-off: one new serverless function, one new table, one new page —
   real but bounded work; gives a real cart and real repeat access.
2. **Keep the 3 static Payment Links, only add Supabase persistence +
   email lookup, skip the cart.** Much less work, but a customer buying 2
   products still does 2 checkouts — doesn't satisfy "one cart," which is
   the actual ask.
3. **Pre-create one static Payment Link per possible product combination
   (7 for 3 products).** Rejected: doesn't scale past 3 products, and still
   isn't a real cart (fixed combinations only, no quantities).

Approach 1 was picked by the owner (confirmed via AskUserQuestion: "Real
digital cart").

## Design

### Shared catalog module
Extract the existing `DIGITAL_CATALOG` object out of `verify-purchase.mjs`
into a new shared module, e.g. `netlify/functions/lib/digitalCatalog.mjs`,
keyed by Stripe product ID, each entry carrying `productId`, `priceId`,
`title`, `filename`, `description`, `pages`. Both functions below import
it. No behavior change to the existing lookup-by-product-id /
lookup-by-price-id maps.

### New function: `create-checkout-session.mjs`
- `POST` only, body `{ productIds: string[] }` (1–3 of the known product
  IDs, de-duplicated).
- Validates every ID is in the shared catalog; 400 on anything unknown or
  on an empty/oversized cart.
- Calls Stripe's Checkout Sessions API (`mode: "payment"`, one line item
  per product ID using its `priceId`, `quantity: 1`), with
  `success_url`/`cancel_url` pointing back at the existing
  `/purchase-success` and bookshop routes (mirroring how the current
  Payment Links are configured, so `PurchaseSuccess.tsx` needs no change
  to how it reads `session_id`).
- Returns `{ url: session.url }`; the frontend does `window.location.href
  = url`.
- Needs `STRIPE_SECRET_KEY` with Checkout Sessions **write** access (the
  existing key is read-only per `verify-purchase.mjs`'s comment — call
  this out to the owner as a required Stripe dashboard change, not
  something this code can do for them).

### Cart UI in `BookshopAndAuthor.tsx`
- Local component state: `cart: string[]` (product IDs), persisted to
  `localStorage` so a refresh doesn't lose it.
- Each `DigitalProductCard` gets an "Add to cart" / "Remove" toggle instead
  of linking straight to `checkoutUrl` (the static Payment Link fields are
  removed from `DigitalProductCard`, replaced by `productId` matching the
  shared catalog's keys — the 3 existing `prod_...` IDs).
- A small sticky cart summary (count + "Checkout" button) appears once the
  cart is non-empty; "Checkout" calls `create-checkout-session`, then
  redirects.
- Empty-cart state: no summary shown, bookshop looks as it does today.

### Order persistence in `verify-purchase.mjs`
- After a session is confirmed `payment_status === "paid"` and `matched`
  items are resolved (existing logic, unchanged), upsert one row into a
  new `bennie_digital_orders` table keyed by `stripe_session_id` (so
  re-visiting the success page / refreshing doesn't duplicate rows):
  `email`, `stripe_session_id`, `items` (jsonb array of `{productId,
  title}`), `amount_total`, `currency`, `created_at`.
- Uses a Supabase client built with `SUPABASE_SERVICE_ROLE_KEY` (new env
  var), server-side only, same function file (no new function needed for
  the write).
- This write is best-effort: if Supabase is unreachable or unconfigured,
  `verify-purchase` still returns the verified purchase/download exactly
  as it does today (fire-and-forget try/catch around the upsert) — a
  library-lookup outage must never block someone's original download.

### New Supabase migration
`supabase/migrations/003_digital_orders.sql`:
- `bennie_digital_orders` table as above, `stripe_session_id` unique.
- RLS enabled; **no** anon/authenticated insert or select policy at all —
  only the service role (which bypasses RLS) can touch it. The owner-read
  policy mirrors the existing `bennie_owner` role pattern used for
  newsletter subscribers, so the owner can see orders from the Master
  Studio later if wanted (not built in this phase, just not blocked).

### New function: `lookup-library.mjs`
- `POST` only, body `{ email: string }`.
- Queries `bennie_digital_orders` by exact email match (service-role
  client), returns the matched items across all their orders, each with
  its `title`/`description`/`filename` (joined back through the shared
  catalog by `productId`) and its own `stripe_session_id` so the existing
  download endpoint can be reused unchanged
  (`/.netlify/functions/verify-purchase?session_id=...&download=...`).
- Always responds `200` with the same shape whether or not the email has
  orders (`{ ok: true, items: [] }` vs populated) — never a 404/empty-vs-
  found distinction a prober could use to test which emails have
  purchased something.
- Basic email format validation (400) before querying, same regex already
  used in the newsletter migration's check constraint.

### New page: "My Library"
- A new, small component (e.g. `MyLibrary.tsx`) reachable from the
  bookshop ("Already purchased? Find your downloads"): one email input,
  one submit, a results list of purchased items each with a working
  "Download" button hitting the existing download endpoint with that
  item's `stripe_session_id` + `productId`.
- No routing framework change needed — wired in the same
  App-level view-switch pattern the existing `PurchaseSuccess` /
  `BookshopAndAuthor` views already use.

## What's left to the builder

- Exact Tailwind styling of the cart summary and My Library page (match
  existing bookshop visual style; no new design direction needed).
- Whether `create-checkout-session` needs rate limiting beyond what
  Netlify/Stripe already provide — not required for launch given current
  traffic, flag as a later hardening item if the owner wants it.
- Exact wording of the "no orders found" vs "check your email" messaging
  on My Library — keep it identical regardless of whether orders exist,
  per the anti-enumeration constraint above.
