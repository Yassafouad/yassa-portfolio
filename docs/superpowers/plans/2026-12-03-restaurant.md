# Tabaq Restaurant Ordering Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A bilingual (en/ar, RTL) restaurant ordering platform: a QR menu with cart and payment, a live kitchen screen, and an owner dashboard with menu management and real sales numbers.

**Architecture:** One Next.js 16 app, built the way Hajz is.
- **Domain logic** (pricing, VAT, options, opening hours, order states) is pure TypeScript in `src/domain/`, tested without a database.
- **Services** in `src/server/` run that logic in database transactions with Drizzle over Postgres (PGlite locally, `DATABASE_URL` deployed).
- **Payments** reuse Hajz's `PaymentProvider` design (Fake, Stripe, Moyasar). Live screens poll a "changes since" endpoint every 3 seconds.

**Tech Stack:** Next.js 16.x, React 19, TypeScript (strict), Tailwind CSS v4, Drizzle ORM 0.45 with `@electric-sql/pglite` 0.6 and `postgres` 4, Better Auth 1.7, next-intl 4, zod 4, `@date-fns/tz` 1.5 with date-fns 4, stripe 23, `qrcode` 1.5, Vitest 5, Playwright, `@axe-core/playwright`.

**Spec:** `docs/superpowers/specs/2026-12-03-restaurant-design.md` (in the portfolio repo; copy it to the new repo's `docs/spec.md` in Task 1).

**Reference code:** `C:\Users\GYMAUII\Desktop\hajz`. "Copy from Hajz" means copy the file, rename booking concepts to order concepts, and keep its tests passing in their adapted form.

## Global Constraints

- **Project:** `C:\Users\GYMAUII\Desktop\tabaq`, its own git repo (repo-local `user.name "Yassa Fouad"`, `user.email freelace45@gmail.com`, `core.autocrlf false`). Never touch the portfolio repo except in Task 12. Never modify the Hajz repo.
- **Next.js:** read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code. Route protection lives in `src/proxy.ts`; `params` and `searchParams` are async.
- **Brand name:** only from `src/config/brand.ts` (`brand.name = "Tabaq"`, `brand.nameAr = "طبق"`), so a rename is one edit.
- **Money:** integers in minor units everywhere; currencies exactly `SAR | AED | USD`; `SAR` uses Moyasar, `AED`/`USD` use Stripe. Prices are VAT-inclusive; `vatMinor = round_half_up(total × rate ÷ (100 + rate))` with `rate` an integer percent stored per restaurant (demo 15).
- **Time:** `timestamptz` in UTC; local days, opening hours and reports use the restaurant's IANA timezone through `@date-fns/tz`. Weekdays 0 = Sunday … 6 = Saturday.
- **Order states:** `pending_payment | new | preparing | ready | completed | cancelled | expired`. Forward moves only (`new → preparing → ready → completed`); `cancelled` from `new` or `preparing`; `expired` only from `pending_payment`. Hold 30 min.
- **Languages:** `en` and `ar`; Arabic is `dir="rtl"`; numbers and dates use `numberingSystem: "latn"`; layout uses only logical CSS (enforced by a unit test copied from Hajz). User-entered text is wrapped in `<bdi>`; phone inputs are `dir="ltr"`.
- **Payments:** test keys only; the fake gateway runs only in development or with `ALLOW_FAKE_GATEWAY=1`; with a missing key and no fake allowed, online payment is refused (counter payment still works).
- **Secrets:** only in `.env.local` (gitignored); every variable documented in `.env.example`; never print `DEMO_OWNER_PASSWORD`. Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Nothing is pushed or deployed without the user's go-ahead.
- **Reserved slugs:** `dashboard, api, r, kitchen, en, ar, dev, sign-in, sign-up, admin, settings`.
- **Poll interval:** 3000 ms, paused while the tab is hidden.
- **Ports:** dev 3400, e2e 3500 (the portfolio uses 3000 and 3100, Hajz 3200 and 3300).

## Review Focus

1. **A customer edits the cart request** (lower price, an unavailable option, a sold-out item, quantity 0 or 500). The server ignores client prices, recomputes from the menu, rejects invalid choices with a message naming the item, and caps quantity at 20. Tests: Task 3 (pricing) and Task 4 (service).
2. **Two screens move the same order at once** (the kitchen marks it ready while the owner cancels). Exactly one change wins; the other gets "This order changed, refreshed" and the latest state. Tests: Task 4 and Task 9.
3. **Orders placed at the same moment, and around local midnight.** Order numbers are unique per restaurant per local day and restart at 1 after midnight in the restaurant's timezone, not UTC. Tests: Task 4.
4. **An item sells out while it is in a customer's cart.** Checkout refuses it, names it, and the cart marks it unavailable so the customer can remove it. Tests: Task 4 and Task 8.
5. **A customer abandons online payment.** The order never appears on the kitchen screen while `pending_payment`; backing out releases it to `expired` at once; a payment arriving after expiry revives it to `new` while the restaurant is open, otherwise flags `needs_refund`. Tests: Task 5.

---

### Task 1: Scaffold the project

**Files:**
- Create: the app via `npx create-next-app@latest tabaq --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm` in `C:\Users\GYMAUII\Desktop`
- Create: `src/config/brand.ts`, `.env.example`, `vitest.config.ts` (projects `unit` on jsdom, `integration` on node), `vitest.setup.ts`, `playwright.config.ts` (port 3500, `workers: 1`, webServer `npm run seed -- --reset && npm run build && npx next start -p 3500` with env `PGLITE_DIR=.data/e2e`, `BETTER_AUTH_URL`, `DEV_OUTBOX=1`, `ALLOW_FAKE_GATEWAY=1`), `docs/spec.md`, `.github/workflows/ci.yml`
- Copy from Hajz: `tests/unit/logical-css.test.ts`, `src/server/rateLimit.ts` with `tests/unit/rateLimit.test.ts`, `src/domain/privacy.ts` with its test
- Test: `tests/unit/smoke.test.ts`

**Interfaces:**
- Produces: `brand: { name: "Tabaq"; nameAr: "طبق" }`; npm scripts `test`, `e2e`, `seed`, `lint`; `allow(key, max, windowMs)`, `clientIp()`, `HOUR`; `maskName`, `maskPhone`, `maskCustomer`, `DEMO_OWNER_EMAIL = "demo@tabaq.test"`.

- [ ] **Step 1:** Search the web for "Tabaq" and "Qahwat Al-Noor" as restaurant or app brands in Saudi Arabia, the UAE and Egypt. If either is a well-known brand, stop and ask the user for another name.
- [ ] **Step 2:** Scaffold, `git init`, set the repo-local config, and read `node_modules/next/dist/docs/` (index, routing, proxy).
- [ ] **Step 3:** Install dev dependencies as in Hajz Task 1, plus `@axe-core/playwright`.
- [ ] **Step 4: Write a failing test.** `smoke.test.ts` asserts `brand.name === "Tabaq"`. Run `npm test`. Expected: FAIL.
- [ ] **Step 5:** Create `brand.ts` and copy the three Hajz files (in `privacy.ts` drop `maskEmail`, since customers give no email). Run `npm test`. Expected: all pass.
- [ ] **Step 6:** `.gitignore` gets `.data/` and `.env.local`. `.env.example` lists `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL=http://localhost:3400`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `MOYASAR_SECRET_KEY`, `MOYASAR_WEBHOOK_SECRET`, `PGLITE_DIR`, `ALLOW_FAKE_GATEWAY`, each with a one-line comment.
- [ ] **Step 7: Commit** `chore: scaffold Tabaq`.

---

### Task 2: Database schema and client

**Files:**
- Create: `src/server/db/schema.ts`, `src/server/db/client.ts`, `drizzle.config.ts`, `drizzle/` (generated plus one custom SQL migration)
- Copy from Hajz: `tests/helpers/db.ts` (`createTestDb`), `src/server/db/errors.ts`
- Test: `tests/integration/schema.test.ts`

**Interfaces:**
- Produces: `getDb(): Promise<Db>`, `createTestDb(): Promise<Db>`, `type Db`, and these tables (snake_case, `id uuid default gen_random_uuid()`):
  - `restaurants` (slug unique, name_en, name_ar, timezone, currency, vat_pct 0–30 check, default_locale, pay_online bool, pay_counter bool, check `pay_online or pay_counter`, kitchen_token_hash, owner_id)
  - `opening_hours` (restaurant_id, weekday 0–6, start_min, end_min; check start < end; 0–1440)
  - `tables` (restaurant_id, label, code; unique(restaurant_id, code); `code` is 6 random url-safe characters)
  - `categories` (restaurant_id, name_en, name_ar, position)
  - `items` (restaurant_id, category_id, name_en, name_ar, desc_en, desc_ar, price_minor ≥ 0, photo (a bundled file name or null), available bool, position)
  - `option_groups` (item_id, name_en, name_ar, min_choices ≥ 0, max_choices ≥ min_choices and ≥ 1, position)
  - `options` (group_id, name_en, name_ar, price_delta_minor ≥ 0, position)
  - `order_counters` (restaurant_id, local_date date, last_no int; pk both)
  - `orders`:
    - restaurant_id, order_no, local_date; unique(restaurant_id, local_date, order_no)
    - type enum `table|pickup`, table_id (required when type = table, by check), customer_name, customer_phone (required for pickup, by check), locale
    - status enum (see Global Constraints), pay_method enum `online|counter`, paid_at, hold_until
    - total_minor, vat_minor, currency, public_token unique, created_at
    - change_seq bigint default `nextval('order_change_seq')`
  - `order_items` (order_id, item_id, name_en, name_ar, unit_price_minor, qty 1–20, options jsonb `{nameEn, nameAr, priceDeltaMinor}[]`, note ≤ 140 chars, line_total_minor)
  - `payments`, `payment_events`: as in Hajz, with `order_id` instead of `booking_id`
  - Better Auth tables, generated in Task 6.
- Custom migration: `create sequence order_change_seq;` and an index on `orders (restaurant_id, change_seq)`.

- [ ] **Step 1: Write the failing tests** in `schema.test.ts`:
  - A second order with the same (restaurant, local_date, order_no) is rejected with code `23505`.
  - A `table` order without `table_id` and a `pickup` order without `customer_phone` are rejected (`23514`).
  - `vat_pct = 31`, `pay_online = false and pay_counter = false`, and an option group with `max_choices < min_choices` are rejected.
  - Updating an order with `change_seq = nextval('order_change_seq')` gives a larger value than any before it.
- [ ] **Step 2:** Run `npx vitest run tests/integration/schema.test.ts`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement the schema and client; `drizzle-kit generate`; add the custom migration.
- [ ] **Step 4:** Run the tests. Expected: 6 passed.
- [ ] **Step 5: Commit** `feat: schema for menus, tables and orders`.

---

### Task 3: Pricing, VAT, options and opening hours

**Files:**
- Create: `src/domain/money.ts` (copy from Hajz, add `vatOf`), `src/domain/pricing.ts`, `src/domain/hours.ts`, `src/domain/orderState.ts`, `src/domain/errors.ts`
- Test: `tests/unit/money.test.ts`, `tests/unit/pricing.test.ts`, `tests/unit/hours.test.ts`, `tests/unit/orderState.test.ts`

**Interfaces:**
- Produces:
  - `vatOf(totalMinor: number, vatPct: number): number`
  - `type MenuItem = { id; nameEn; nameAr; priceMinor; available; groups: { id; nameEn; nameAr; minChoices; maxChoices; options: { id; nameEn; nameAr; priceDeltaMinor }[] }[] }`
  - `type CartLine = { itemId: string; qty: number; optionIds: string[]; note?: string }`
  - `priceCart(menu: Map<string, MenuItem>, lines: CartLine[]): PricedCart` where `PricedCart = { lines: PricedLine[]; totalMinor: number }` and `PricedLine` carries the snapshot fields of `order_items`. Throws `CartError` with `{ code: "unavailable" | "invalid_options" | "unknown_item" | "bad_qty" | "empty", itemId?: string }`.
  - `isOpen(hours: { weekday; startMin; endMin }[], tz: string, at: Date): boolean`
  - `canMove(from: OrderStatus, to: OrderStatus): boolean`, `nextKitchenStatus(s): OrderStatus | null`
  - `InvalidTransitionError` (copy from Hajz).

- [ ] **Step 1: Write the failing tests:**
  - `vatOf(11500, 15) === 1500`; `vatOf(1000, 5) === 48` (47.6 rounds up); `vatOf(0, 15) === 0`.
  - `priceCart`: a 2 × latte (1600) with "Large" (+300) and "Oat milk" (+200) totals 4200; a required single-choice group with no choice throws `invalid_options`; three extras where `max_choices = 2` throws `invalid_options`; an option id from another item throws `invalid_options`; an unavailable item throws `unavailable` with its `itemId`; `qty` 0 or 21 throws `bad_qty`; an empty cart throws `empty`; a note over 140 characters is cut to 140.
  - `isOpen`: Riyadh hours 07:00–23:00, at 22:59 local open, 23:00 closed; an interval ending at 1440 covers 23:59; Saturday hours don't apply on Sunday.
  - `canMove`: every allowed move true; `ready → preparing`, `completed → cancelled`, `ready → cancelled`, `new → expired` false.
- [ ] **Step 2:** Run `npx vitest run --project unit`. Expected: FAIL.
- [ ] **Step 3:** Implement. `priceCart` reads only ids and quantities from lines; prices come only from `menu`.
- [ ] **Step 4:** Run the tests. Expected: all pass.
- [ ] **Step 5: Commit** `feat: pricing, VAT, options and opening hours`.

---

### Task 4: Order service

**Files:**
- Create: `src/server/menu.ts`, `src/server/orders.ts`
- Copy from Hajz: `tests/helpers/seed.ts` pattern, as `seedFixture(db)` with one Riyadh restaurant, two tables, a coffee category (Latte with Size and Milk groups, Espresso) and a bakery category (Croissant, sold-out Cheesecake)
- Test: `tests/integration/orders.test.ts`

**Interfaces:**
- Consumes: `priceCart`, `isOpen`, `canMove`, `vatOf` (Task 3).
- Produces:
  - `loadMenu(db, restaurantId): Promise<{ categories: (Category & { items: MenuItem[] })[]; byId: Map<string, MenuItem> }>`
  - `placeOrder(db, input: { restaurantId; type: "table" | "pickup"; tableCode?: string; customerName: string; customerPhone?: string; locale: "en" | "ar"; payMethod: "online" | "counter"; lines: CartLine[]; now: Date }): Promise<Order>`. Throws `CartError`, `ClosedError`, `PayMethodError`. Online orders start `pending_payment` with `hold_until = now + 30 min`; counter orders start `new`.
  - `moveOrder(db, input: { orderId; restaurantId; to: OrderStatus; expectedFrom: OrderStatus }): Promise<Order>`. Conditional update on `status = expectedFrom`; throws `StaleOrderError` when 0 rows changed. Sets `change_seq = nextval(...)`.
  - `markPaid(db, { orderId, restaurantId, now })` (counter orders only), `cancelOrder(db, { orderId, restaurantId, expectedFrom })` (sets `needs_refund` on a paid online payment), `setAvailability(db, { itemId, restaurantId, available })`.
  - `expireHolds(db, now)` and `releaseHold(db, orderId)` (copy the Hajz `holds.ts` guard: never release a paid order).
  - `changesSince(db, restaurantId, since: bigint): Promise<{ seq: bigint; orders: KitchenOrder[] }>` returning orders with `change_seq > since`, excluding `pending_payment` and `expired`.
  - `getOrderByToken(db, token)`.

- [ ] **Step 1: Write the failing tests** in `orders.test.ts`:
  - A counter order from table T1 is `new`, totals and VAT match `priceCart`/`vatOf`, and its items hold name and price snapshots (changing the menu price afterwards leaves the order unchanged).
  - A request with a client-side price field is ignored; the stored total is the menu total.
  - The sold-out Cheesecake is rejected with `CartError { code: "unavailable", itemId }`.
  - An unknown table code, a pickup without a phone, and an order outside opening hours are rejected.
  - Ten orders placed in parallel get order numbers 1–10 with no gaps or duplicates; an order at 23:59 Riyadh and one at 00:01 the next Riyadh day get numbers 11 and 1.
  - `moveOrder` from `new` to `preparing` succeeds; a second call with `expectedFrom: "new"` throws `StaleOrderError`; `ready → preparing` throws `InvalidTransitionError`.
  - `cancelOrder` with `expectedFrom: "new"` after the kitchen moved the order to `preparing` throws `StaleOrderError`; cancelling a `ready` order throws `InvalidTransitionError`.
  - `changesSince(0)` lists `new` orders but not `pending_payment` ones; after a move, `changesSince(previousSeq)` returns only the moved order.
  - `releaseHold` expires an unpaid online order and refuses a paid one.
- [ ] **Step 2:** Run `npx vitest run --project integration tests/integration/orders.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement. Order numbers come from `insert into order_counters … on conflict do update set last_no = order_counters.last_no + 1 returning last_no`, inside the same transaction as the order insert.
- [ ] **Step 4:** Run the tests. Expected: all pass.
- [ ] **Step 5: Commit** `feat: order service with daily numbers and safe status moves`.

---

### Task 5: Payments

**Files:**
- Copy from Hajz: `src/server/payments/{types,fake,stripe,moyasar,service,mode}.ts`, the webhook routes under `src/app/api/webhooks/`, `src/app/dev/pay/[paymentId]/page.tsx`, `src/server/actions/devpay.ts`, and the release route as `src/app/api/orders/[orderId]/release/route.ts`
- Test: `tests/integration/payments.test.ts` (adapted from Hajz)

**Interfaces:**
- Consumes: `placeOrder`, `releaseHold` (Task 4).
- Produces: `providerFor(currency)`, `startPayment(db, { order, provider, description, successUrl, cancelUrl, now })`, `handlePaymentEvent(db, provider, event, now)`, `GatewayNotConfiguredError`, `isTestMode()`. A `paid` event moves `pending_payment → new` and sets `paid_at`. A `paid` event on an `expired` order moves it to `new` if the restaurant is open at `now`; otherwise the payment becomes `needs_refund`.

- [ ] **Step 1: Write the failing tests:** the Hajz payment tests with orders in place of bookings, plus:
  - A paid order appears in `changesSince`; an unpaid one doesn't.
  - Late payment while open revives to `new`; late payment after closing gives `needs_refund`.
  - Cancelling a paid order marks its payment `needs_refund`.
  - In production without `ALLOW_FAKE_GATEWAY`, `providerFor("SAR")` throws `GatewayNotConfiguredError` when Moyasar has no key.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Copy and adapt the Hajz files.
- [ ] **Step 4:** Run them. Expected: all pass.
- [ ] **Step 5: Commit** `feat: online payments for orders`.

---

### Task 6: Auth, onboarding and the kitchen link

**Files:**
- Copy from Hajz: `src/server/auth.ts`, `src/server/owner.ts`, `src/server/actions/auth.ts`, `src/proxy.ts`, the sign-in, sign-up and onboarding pages and forms
- Create: `src/server/restaurants.ts`, `src/server/kitchen.ts`
- Test: `tests/integration/auth.test.ts`, `tests/integration/kitchen.test.ts`

**Interfaces:**
- Produces:
  - `createRestaurant(db, ownerId, input)` with a unique slug (copy the Hajz slug logic and reserved list).
  - `requireOwner(locale)` returning `{ ...owner, restaurant, demo: boolean }`. For the demo owner, menu, tables and settings actions return `{ errors: { form: "demo" } }`; order moves, `markPaid`, `cancelOrder` and `setAvailability` stay allowed.
  - `rotateKitchenToken(db, restaurantId): Promise<string>` (stores a SHA-256 hash, returns the 32-byte url-safe token once) and `restaurantForKitchen(db, token): Promise<Restaurant | null>` (compares hashes).

- [ ] **Step 1: Write the failing tests:** sign-up then onboarding creates a restaurant with default hours (every day 08:00–23:00); a reserved slug gets a suffix; a rotated token opens the kitchen and the previous token no longer does; a wrong token returns null.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run them. Expected: all pass.
- [ ] **Step 5: Commit** `feat: owners, restaurants and kitchen link`.

---

### Task 7: Bilingual shell and visual identity

**Files:**
- Copy from Hajz: `src/i18n/*`, `messages/{en,ar}.json` structure, `src/app/[locale]/layout.tsx` pattern, `src/components/ui/{Field,Button,LocaleSwitch}.tsx`, the test-mode banner
- Create: `src/app/globals.css` tokens, `src/components/menu/` primitives

**Interfaces:**
- Produces: the theme tokens (`--color-*`, `--radius-*`, fonts) every later screen uses; `PageShell` for public pages.

- [ ] **Step 1:** Load the `frontend-design` skill. Write a short token plan (4–6 colours, two typefaces with Arabic coverage, layout idea) for a café menu read on a phone at a table. It must look clearly different from Hajz (no iris purple, no Hajz fonts). Show the plan to the user before building.
- [ ] **Step 2:** Implement the tokens and shell; run the logical-CSS test and `npm run lint`. Expected: pass.
- [ ] **Step 3: Commit** `feat: bilingual shell and visual identity`.

---

### Task 8: Customer menu, cart and order page

**Files:**
- Create: `src/app/[locale]/r/[slug]/page.tsx` (menu), `src/app/[locale]/r/[slug]/checkout/page.tsx`, `src/app/[locale]/o/[token]/page.tsx` (live order), `src/app/[locale]/o/[token]/receipt/page.tsx`, `src/components/menu/{ItemSheet,Cart,CartButton}.tsx`, `src/lib/cart.ts`, `src/server/actions/order.ts`, `src/app/api/orders/[token]/route.ts` (status JSON), `src/lib/usePoll.ts`, `public/menu/*.webp` (bundled demo photos)
- Test: `tests/unit/cart.test.ts`, `tests/e2e/order.spec.ts`

**Interfaces:**
- Consumes: `loadMenu`, `placeOrder`, `startPayment`, `getOrderByToken`.
- Produces:
  - `cart.ts`: `CartLine[]` kept in `localStorage` per restaurant slug; `addLine`, `setQty`, `removeLine`, `clear`.
  - `submitOrder(prev, form)` server action: honeypot, `allow("order:ip:…", 30, HOUR)`, `placeOrder`, then a redirect to the gateway or to `/{locale}/o/{publicToken}`. On `CartError` it returns `{ errors: { form: code, itemId } }`.
  - `usePoll<T>(url: string, intervalMs = 3000): T | undefined`, paused while `document.hidden`.

- [ ] **Step 1: Write the failing tests:**
  - `cart.test.ts`: adding the same item with the same options merges lines; different options make separate lines; quantities are capped at 20.
  - `order.spec.ts`:
    - en: open table T1's menu, add a Large Oat Latte and a Croissant, pay with the fake gateway, land on the order page showing "Received" and the right total and VAT.
    - ar: the same flow is `dir="rtl"` and the total shows Latin digits.
    - Pickup with "Pay at the counter": the order page shows "Received" and "Pay at the counter"; the receipt page lists the items, the total and the VAT amount.
    - The sold-out Cheesecake shows "Sold out" and has no add button.
    - With a cart containing the Croissant, mark it unavailable in the database, then check out: the page names the Croissant as unavailable and the order isn't placed.
    - Backing out of the fake payment page returns to the cart with the order released.
    - axe finds no violations on the menu and order pages.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement. The menu is a server component; only the item sheet and cart are client components. Prices on the client are for display only.
- [ ] **Step 4:** Run `npm test` and `npx playwright test tests/e2e/order.spec.ts`. Expected: all pass.
- [ ] **Step 5: Commit** `feat: QR menu, cart, checkout and live order page`.

---

### Task 9: Kitchen screen

**Files:**
- Create: `src/app/[locale]/kitchen/[token]/page.tsx`, `src/components/kitchen/{Board,OrderCard}.tsx`, `src/app/api/kitchen/[token]/changes/route.ts`, `src/server/actions/kitchen.ts`, `public/sounds/new-order.mp3` (a short self-made or CC0 chime; record its source in `docs/credits.md`)
- Test: `tests/e2e/kitchen.spec.ts`

**Interfaces:**
- Consumes: `restaurantForKitchen`, `changesSince`, `moveOrder`, `setAvailability`, `usePoll`.
- Produces: `GET /api/kitchen/{token}/changes?since=` → `{ seq: string; orders: KitchenOrder[] }` (404 for a bad token); actions `kitchenMove(token, orderId, from, to)` and `kitchenSoldOut(token, itemId)`.

- [ ] **Step 1: Write the failing tests** (two browser contexts in one test):
  - Place an order as a customer; within 5 seconds it appears on the kitchen screen with its number, table and options.
  - Tap through Preparing → Ready; the customer's order page shows "Ready" within 5 seconds.
  - Open the kitchen in two tabs, tap "Preparing" in one, then "Preparing" in the other: the second shows "This order changed, refreshed" and the card shows Preparing.
  - "Sold out" on an item removes the add button from the customer menu after a reload.
  - A wrong token shows the 404 page.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement. The board keeps orders by id and merges each poll's changes; completed and cancelled orders leave the board.
- [ ] **Step 4:** Run them. Expected: all pass.
- [ ] **Step 5: Commit** `feat: live kitchen screen`.

---

### Task 10: Owner dashboard

**Files:**
- Create: `src/app/[locale]/dashboard/{layout,page}.tsx` (live board and stats), `dashboard/orders/{page,[id]/page}.tsx` (history and detail), `dashboard/orders/export/route.ts` (CSV), `dashboard/menu/**` (categories, items, option groups), `dashboard/tables/{page,print/page}.tsx`, `dashboard/kitchen/page.tsx`, `dashboard/settings/page.tsx` (profile, VAT, payment choice, opening hours, gateway shown from the currency), `src/server/stats.ts`, `src/server/actions/dashboard.ts`, `src/components/owner/HourChart.tsx` (plain SVG, no chart library)
- Test: `tests/integration/stats.test.ts`, `tests/e2e/dashboard.spec.ts`

**Interfaces:**
- Consumes: everything above.
- Produces: `dashboardStats(db, restaurantId, tz, now): Promise<{ salesToday; salesWeek; salesMonth; ordersWeek; avgOrderWeek; topItems: { nameEn; nameAr; qty }[]; byHour: number[] /* 24, last 30 days */ }>`. Sales count only orders that are paid (online) or marked paid (counter) and not cancelled.

- [ ] **Step 1: Write the failing tests:**
  - `stats.test.ts`: cancelled and unpaid orders don't count; an order at 00:30 Riyadh counts in that Riyadh day and in hour 0; `topItems` sums quantities across orders; `avgOrderWeek` is 0 with no orders (no division by zero).
  - `dashboard.spec.ts` (as the writable second seeded owner, like Hajz's Fade Studio):
    - Add a category and an item with a required Size group; it appears on the public menu and can't be ordered without a size.
    - Add a table; the print page shows its QR code and label.
    - Mark a counter order paid; today's sales go up by its total.
    - Cancel a `new` order from its detail page; it leaves the live board and the kitchen screen.
    - Change opening hours so the restaurant is closed now; the public menu shows the closed message and has no checkout button.
    - Export CSV for today; the file has a header row and the order.
    - Rotate the kitchen link; the old link 404s.
    - The demo owner sees the "shared demo" banner, masked customer names and phones, disabled menu and settings forms, and can still move an order.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement. The live board reuses `usePoll` and the kitchen's change feed through an owner-only endpoint.
- [ ] **Step 4:** Run them. Expected: all pass.
- [ ] **Step 5: Commit** `feat: owner dashboard with menu, tables, history and stats`.

---

### Task 11: Landing page, seed data, polish

**Files:**
- Create: `src/app/[locale]/page.tsx`, `scripts/seed.ts` (copy the Hajz password handling: generate once into `.env.local` as `DEMO_OWNER_PASSWORD`, never print it), `README.md`
- Test: `tests/e2e/landing.spec.ts`, `tests/e2e/a11y.spec.ts`

**Interfaces:**
- Produces: `npm run seed [-- --reset]` seeding Qahwat Al-Noor (SAR, Moyasar, VAT 15, Riyadh, open 07:00–23:00 daily, tables 1–12, about 20 items in 4 categories with photos and options, and 30 days of realistic past orders so the stats and chart have data); a second writable demo restaurant for tests; the demo kitchen token written to `.env.local` as `DEMO_KITCHEN_TOKEN`.

- [ ] **Step 1: Write the failing tests:** the landing page offers "Order from table 7", "Open the kitchen screen" and "Open the owner dashboard" in en and ar, and each one opens the right screen; axe finds no violations on the landing page.
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3:** Implement the landing page (it shows a side-by-side hint on wide screens), the seed and the README (what it does, how to run, the design choices: server-side pricing, daily order numbers, safe status moves, polling and its upgrade path, demo limits).
- [ ] **Step 4:** Run `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run e2e`. Expected: all pass. Run Lighthouse (mobile) on the landing page and the menu against `next start`; fix anything under 95 or report what is left.
- [ ] **Step 5: Commit** `feat: landing page, demo data and README`.

---

### Task 12: Portfolio case study (after v1; ask the user first)

**Files (portfolio repo):** `src/content/projects.ts`, `public/images/work/tabaq*.webp` (via `scripts/capture.mjs` against `next start`, never the dev server), the portfolio tests that count or order case studies.

- [ ] **Step 1:** Ask the user to approve adding the project and where it goes in the order.
- [ ] **Step 2:** Capture the menu on a phone-sized viewport, the kitchen screen, and the dashboard. Add a `case-study` entry with the problem, the solution and highlights drawn from the real features; no invented metrics. Run the portfolio unit and e2e tests (stop anything on port 3100 first) and commit in the portfolio repo.
