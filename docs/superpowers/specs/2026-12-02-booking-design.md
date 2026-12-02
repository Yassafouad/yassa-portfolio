# Booking platform — design spec

**Date:** 2026-12-02
**Status:** Draft for review
**Working name:** Hajz (حجز, "booking"). Defined once in `src/config/brand.ts`, so renaming is a one-line change.
**Project folder:** `C:\Users\GYMAUII\Desktop\hajz` (its own git repo, separate from the portfolio).

## Why this exists

It's a portfolio project for Yassa Fouad that proves three things the current portfolio doesn't:

1. **Full-stack:** auth, a real database, payments, webhooks, email, and an admin dashboard.
2. **Arabic + English with proper RTL,** the strongest differentiator for GCC clients.
3. **Two payment gateways behind one interface:** Stripe (global) and Moyasar (Saudi: mada, Apple Pay).

It must work as a convincing live demo. A visitor should be able to book an appointment end to end and open the owner dashboard with a demo account in under a minute.

## Users

- **Business owner:** signs up, sets up a business, and manages services, staff, hours and bookings.
- **Customer:** books on the business's public page as a guest (no account). They manage their booking through a private signed link in their email.
- **Staff:** bookable resources with their own hours. They don't log in in v1.

The platform works for any appointment-based business: clinics, salons, barbers, studios, consultants. The demo seeds two businesses:

| Demo business | Type | Currency | Gateway | Timezone |
|---|---|---|---|---|
| Lumen Dental | Clinic | SAR | Moyasar | Asia/Riyadh |
| Fade Studio | Barbershop | AED | Stripe | Asia/Dubai |

These names are fictional. Check before seeding that neither is a well-known real brand.

## Features (v1)

### Owner
- Sign up and sign in with email and password.
- Create a business with:
  - name;
  - slug, generated from the name, unique, and not one of the reserved words;
  - IANA timezone (default `Asia/Riyadh`);
  - currency: `SAR`, `AED` or `USD`;
  - default language.
- **Services:** name (ar + en), duration in minutes, price, deposit % (0–100; 0 means pay at the venue), and buffer minutes after the appointment.
- **Staff:** name (ar + en), the services they offer, weekly hours (several intervals per weekday), and time off (date ranges).
- **Dashboard:**
  - Today and upcoming bookings, plus a week calendar.
  - A booking detail view with actions: cancel, mark completed, mark no-show.
  - Stats computed from the data: bookings this week, deposits collected this month, and no-show rate over the last 30 days.
- **Settings:** business profile. It shows which gateway the business uses, derived from its currency.

### Customer (public page `/{locale}/b/{slug}`)
1. Pick a service.
2. Pick a staff member, or "Any available".
3. Pick a date, then a time slot. Times show in the business's timezone with the zone labeled.
4. Enter name, email and phone.
5. If the deposit is above 0, pay it on the gateway's hosted page. Otherwise the booking is confirmed straight away.
6. See the confirmation page, with an "Add to calendar" `.ics` download.
7. Receive a confirmation email in the language used to book. Its manage link allows cancelling up to 24 hours before the appointment.

### Platform
- A landing page at `/{locale}` explains the product, with two calls to action: "Book a demo appointment" (goes to Lumen Dental) and "Open the owner dashboard" (signs in with the demo account).
- Languages are `en` and `ar`. Arabic sets `dir="rtl"` and uses logical CSS throughout. Digits are Latin (`latn`) in both languages.

## Booking rules

- **Slot step:** 15 minutes.
- **Footprint:** a slot occupies `duration + buffer`, and the whole footprint must fit inside one working interval.
- **Lead time and horizon:** the earliest bookable slot is 2 hours from now, and the latest is 60 days ahead.
- **Lifecycle:**
  - Payment needed: `pending_payment`, with a 30-minute hold (matching the shortest expiry Stripe Checkout allows), moving to `confirmed`, or to `expired` when the hold runs out.
  - No deposit: `confirmed` right away.
  - From `confirmed`: `cancelled`, `completed` or `no_show`.
- **No double booking:** a Postgres exclusion constraint (via `btree_gist`) rejects overlapping footprints for the same staff member, for rows in `pending_payment` or `confirmed`. Expired holds are marked `expired` inside the same transaction, before a new hold is inserted.
- **Late payment:** a payment that confirms after its hold expired still confirms the booking if the slot is free. If the slot is taken, the booking stays `expired`, the payment is flagged `needs_refund`, and the owner gets an email. Refunds are done by hand in v1.
- **"Any available":** chooses the qualified staff member who is free at that slot and has the fewest bookings that day. Ties go to the lowest staff id.
- **Customer cancellation:** allowed until 24 hours before the start. The owner can cancel at any time.

## Payments

- **Interface:** `PaymentProvider`, with `createCheckout` and `parseWebhook`.
- **Gateway by currency:** `SAR` uses Moyasar; `AED` and `USD` use Stripe.
- **Adapters:**
  - **Fake:** for local development and tests. A hosted page at `/dev/pay/{id}` with "Pay" and "Fail" buttons, which returns 404 in production.
  - **Stripe:** Checkout Session plus a signed webhook.
  - **Moyasar:** a hosted Invoice plus a webhook checked with its secret token.
- **Amounts:** integer minor units (halalas, fils, cents). The deposit is rounded half up to the nearest minor unit.
- **Webhooks:**
  - Idempotent: every event is stored with a unique `(provider, event_id)`, and repeats are ignored.
  - Checked: the amount and currency must match the booking.
- **Test mode only:** test keys only, ever. Without keys, the app uses the Fake provider and shows a "Test mode" banner.

## Email

- **Interface:** `Mailer`.
- **Development:** the dev outbox stores emails in the database, viewable at `/dev/outbox` (404 in production).
- **Production:** Resend.
- **Templates** (en + ar): booking confirmed (customer), new booking (owner), booking cancelled (customer), and payment needs refund (owner).

## Data

- **Database:** Postgres via Drizzle ORM.
- **Locally:** PGlite (Postgres in WebAssembly, stored in `./.data`), because Docker isn't installed.
- **Deployed:** any Postgres via `DATABASE_URL` (Supabase planned).
- **Timestamps:** `timestamptz` in UTC. Business-local time is calculated with the business's IANA timezone.
- **Auth:** Better Auth (email and password, Drizzle adapter), so the app doesn't depend on a hosting provider.

## Quality bar

- **Unit tests (Vitest):** slot engine, money, state transitions.
- **Integration tests:** against PGlite, covering the constraint, the booking service and the webhooks.
- **End-to-end tests (Playwright):** the full booking flow in en and ar with the Fake gateway, plus the race for the same slot.
- **Lighthouse:** 95+ on the landing and booking pages, with no axe violations.
- **Repository:** `.env.example` documents every variable. Secrets never get committed. A CI workflow (GitHub Actions) runs the tests.

## Out of scope (v1)

- Staff logins.
- SMS and WhatsApp notifications.
- Recurring bookings.
- Multiple locations.
- Automated refunds.
- Custom domains.
- File and logo uploads.
- Calendar sync.
- Deployment (it needs the user's go-ahead and accounts).

## After v1

1. Deploy: Vercel, Supabase Postgres, Stripe and Moyasar test keys, and Resend. This needs the user's approval and accounts.
2. Add a case study to the portfolio, with screenshots of the finished app.
3. Build a mobile app for customers (Expo) on top of the same API (a separate plan).
