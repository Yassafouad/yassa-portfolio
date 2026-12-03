# Tabaq: restaurant ordering platform (design)

**Status:** draft, waiting for the user's review.
**Project folder:** `C:\Users\GYMAUII\Desktop\tabaq` (its own git repo, separate from the portfolio and from Hajz).
**Working name:** Tabaq (طبق, "dish"). Check before building that it isn't a well-known brand in the GCC or Egypt; rename if it is.

## Why this exists

It's the second full-stack demo for Yassa Fouad's portfolio, and it proves what the current projects don't:

1. **Dashboards and internal tools** with real data: live orders, sales and best sellers, not a static admin template.
2. **Real-time operations:** an order placed on a phone appears on the kitchen screen within seconds, and the customer sees each status change.
3. **A product restaurant owners in Egypt and the Gulf actually ask for:** a QR menu in Arabic and English with ordering and payment.

The live demo must show all three in under a minute: scan or open table 7's menu, order, watch it land on the kitchen screen, move it to "Ready", and see the owner's numbers update.

## Users

- **Owner:** signs up, builds the menu, sets up tables, and watches orders and sales.
- **Kitchen:** a screen on a tablet or TV, opened with a private link (no account). It shows live orders and moves them along.
- **Customer:** orders as a guest from a table's QR code, or for pickup from the restaurant's public page. No account.

The demo seeds one restaurant (fictional, name checked before seeding):

| Demo restaurant | Type | Currency | Gateway | VAT | Timezone |
| --- | --- | --- | --- | --- | --- |
| Qahwat Al-Noor | Café and bakery | SAR | Moyasar | 15% | Asia/Riyadh |

## Features (v1)

### Owner dashboard

- Sign up and sign in with email and password; create a restaurant with name, slug, timezone, currency (`SAR`, `AED`, `USD`), VAT rate, default language, and opening hours.
- **Menu:**
  - Categories (ar + en, ordered).
  - Items: name and description (ar + en), price, photo (from a fixed set of bundled demo photos in v1), and an "available" switch for sold-out items.
  - Options groups, such as Size (pick one, required) or Extras (pick up to N), each option with a price change.
- **Tables:** add, rename and remove tables. Each table has a printable QR code (a print-ready page with one card per table).
- **Live orders:** a board of today's orders by status, with order detail, cancel, and "mark paid" for pay-at-counter orders.
- **Order history:** filter by date range, status and type (table or pickup), with CSV export.
- **Stats from real data:** sales today, this week and this month; number of orders and average order value; best-selling items; orders by hour of day (chart).
- **Kitchen link:** show, copy and regenerate the kitchen screen's private link.
- **Settings:** restaurant profile, VAT rate, payment choice (online, at the counter, or both), and which gateway the currency uses.

### Kitchen screen (`/{locale}/kitchen/{token}`)

- Large cards for every active order, oldest first, with the order number, table or "Pickup", items with their options and notes, and the time since it was placed.
- One tap moves an order: New → Preparing → Ready → Completed.
- New orders play a short sound (after the screen has been tapped once, as browsers require) and highlight.
- Mark an item sold out straight from the screen.

### Customer

1. Open the menu from a table QR (`/{locale}/r/{slug}?table={code}`) or for pickup (`/{locale}/r/{slug}`).
2. Browse categories, open an item, choose options, add a note, and add to the cart. Sold-out items show but can't be added.
3. Review the cart, with prices including VAT and the VAT amount shown.
4. Give a name (and a phone number for pickup).
5. Pay online on the gateway's hosted page, or choose "Pay at the counter" when the restaurant allows it.
6. Land on a live order page: order number, items, total, and a status that updates by itself (Received → Preparing → Ready).
7. Get a receipt page that can be printed or saved as PDF from the browser.

### Platform

- A landing page at `/{locale}` with three calls to action: "Order from table 7", "Open the kitchen screen" and "Open the owner dashboard". On a wide screen it suggests opening the menu and the kitchen side by side.
- Languages `en` and `ar`. Arabic sets `dir="rtl"` and uses logical CSS throughout. Digits are Latin in both.

## Order rules

- **Prices are checked on the server.** The cart sends item and option ids only. The server recalculates every price from the menu and rejects unavailable items or invalid option choices.
- **Snapshot:** an order stores each item's name, options and prices as they were when ordered, so menu edits never change past orders.
- **VAT:** prices are VAT-inclusive. VAT = total × rate ÷ (100 + rate), rounded half up in minor units, and shown on the cart and receipt.
- **Order number:** a short number per restaurant per local day (1, 2, 3 …), shown to the customer and the kitchen.
- **Opening hours:** outside them the menu still shows, but ordering is closed with a clear message.
- **Lifecycle:**
  - Paying online: `pending_payment` (30-minute hold) → `new` once paid, or `expired`.
  - Paying at the counter: `new` straight away, with the payment marked unpaid until the owner marks it paid.
  - Then `new` → `preparing` → `ready` → `completed`. Only forward moves are allowed, and each one is a conditional update so two screens can't clash.
  - `cancelled` from `new` or `preparing` (owner only). A paid order that is cancelled is flagged `needs_refund`; refunds are by hand in v1.
- **Abuse limits:** a honeypot and per-IP limits on placing orders, as in Hajz.

## Real time

- The kitchen screen, the live orders board and the customer's order page poll a small JSON endpoint every 3 seconds, asking only for changes since the last version they saw. This works on any host, including Vercel, with no extra service.
- Moving to push (Supabase Realtime or server-sent events) is a later improvement behind the same client hook.

## Payments

Reuse Hajz's design: a `PaymentProvider` interface with Fake, Stripe and Moyasar adapters; the gateway picked by currency (`SAR` Moyasar, `AED`/`USD` Stripe); idempotent, checked webhooks; integer minor units; test keys only; and the fake gateway only in development or with `ALLOW_FAKE_GATEWAY=1`.

## Demo safety

- The shared demo owner's dashboard can change only order statuses and item availability (what the demo needs). Menu, tables and settings are read-only for it.
- Customer names and phone numbers are masked for the demo owner, as in Hajz.
- The demo kitchen link is public, and a nightly reset (or a reset on each seed) clears old demo orders.

## Data

- Postgres via Drizzle ORM; PGlite locally; any Postgres through `DATABASE_URL` when deployed.
- Better Auth for owners. The kitchen token is a random secret stored hashed and is rotated from the dashboard.
- Timestamps in UTC; days, hours and reports in the restaurant's timezone.

## Quality bar

- **Unit tests:** price and VAT calculation, option validation, opening hours, status transitions.
- **Integration tests (PGlite):** placing orders, price tampering rejected, sold-out items rejected, daily order numbers, webhooks, stats queries.
- **End-to-end tests (Playwright):**
  - Order from a table in en and ar; the order appears on the kitchen screen; the kitchen marks it ready; the customer's page shows "Ready".
  - Pickup with pay at the counter; the owner marks it paid.
  - A sold-out item can't be ordered.
- **Lighthouse:** 95+ on the landing page and the menu on mobile, with no axe violations.
- **Repository:** `.env.example` documents every variable, no secrets committed, CI runs the tests.

## Out of scope (v1)

- Delivery, drivers and maps.
- Receipt printers and POS hardware.
- Inventory and ingredients.
- Staff accounts and roles beyond the owner and the kitchen link.
- Loyalty, coupons, tips and split bills.
- Multiple branches.
- Paymob (Egyptian pounds) and cash-on-delivery.
- Photo uploads (bundled demo photos only).
- WhatsApp and SMS notifications.
- Deployment (it needs the user's go-ahead and accounts).

## After v1

1. Deploy (Vercel, Supabase, test keys), with the user's approval.
2. A portfolio case study with real screenshots, including the menu and kitchen screen side by side.
3. Candidates for v2: Paymob for EGP, photo uploads, WhatsApp order notifications, push instead of polling.
