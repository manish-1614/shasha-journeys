# ShaSha Journeys — Technical Architecture Document
## Document B · Web Application & Internal Operating Tools

| | |
|---|---|
| **Version** | 1.1 (Draft) |
| **Date** | 14 August 2026 |
| **Owner** | Abhishek Saha, Founder |
| **Status** | For review |
| **Companion** | Document A — Product Requirements (v1.1, delivered) · Document C — Design System & UX (next) |

> **Revision note (1.0 → 1.1).** Realigned to PRD v1.1: the **four-cluster / thirteen-product** line, a **2–8 pax** pricing model, the **sedan tier**, **owned-homestay marginal-cost** treatment, and an explicit **GST line**. The pricing engine and the internal costing calculator (FR-TLS-01) now share one engine. Architecture and the cost-confidentiality guarantees are unchanged — prices remain configuration data.

---

# 1. Document Control

Implements Document A. Requirement IDs (`FR-`, `NFR-`) are referenced throughout so every architectural choice traces to a product requirement.

| Sections | Covers |
|---|---|
| 2–6 | Principles, stack, system and application structure |
| 7–11 | Data model and database design |
| 12–13 | Pricing engine and cost confidentiality |
| 14–20 | Public site, admin, auth, storage, payments, messaging, integrations |
| 21–25 | API, performance, security, DPDP, observability |
| 26–29 | Environments, testing, backup, risks |

---

# 2. Architecture Overview

A **modular monolith** — one deployable application with strictly separated internal modules, backed by a single PostgreSQL database and object storage.

```
┌─────────────────────────────────────────────────────────┐
│                    Visitors / Organisers                 │
└───────────────┬─────────────────────────────────────────┘
                │ HTTPS
┌───────────────▼─────────────────────────────────────────┐
│  Next.js 15 Application (Vercel — Edge + Node runtime)   │
│                                                          │
│  ┌────────────────────┐  ┌───────────────────────────┐  │
│  │  PUBLIC SURFACE    │  │  ADMIN SURFACE            │  │
│  │  SSG / ISR         │  │  SSR, auth-gated          │  │
│  │  Itineraries, SEO  │  │  Enquiries, pricing,      │  │
│  │  Enquiry form      │  │  quotes, trackers         │  │
│  └─────────┬──────────┘  └────────────┬──────────────┘  │
│            │                          │                  │
│  ┌─────────▼──────────────────────────▼──────────────┐  │
│  │  DOMAIN MODULES                                    │  │
│  │  catalogue · pricing · enquiry · quote · booking   │  │
│  │  payment · documents · vendors · notifications     │  │
│  └─────────┬──────────────────────────┬──────────────┘  │
│            │                          │                  │
│  ┌─────────▼──────────┐   ┌───────────▼──────────────┐  │
│  │ publicRepo         │   │ adminRepo                │  │
│  │ (cost-blind)       │   │ (full access)            │  │
│  └─────────┬──────────┘   └───────────┬──────────────┘  │
└────────────┼──────────────────────────┼─────────────────┘
             │                          │
      ┌──────▼──────────────────────────▼──────┐
      │  PostgreSQL (Supabase)                  │
      │  + view: packages_public (no cost)      │
      │  + RLS on every table (default-deny)    │
      └─────────────────┬───────────────────────┘
                        │
      ┌─────────────────▼───────────────────────┐
      │  Object Storage (Supabase Storage)       │
      │  media/ (public CDN) · docs/ (encrypted) │
      └──────────────────────────────────────────┘

External: Razorpay (Payment Links) · Resend (email) · wa.me (WhatsApp) · Plausible (analytics)
```

## 2.1 Why a modular monolith
| Alternative | Rejected because |
|---|---|
| Microservices | One operator, ~200 enquiries/month. Operational overhead and network boundaries buy nothing; they add failure modes. |
| Serverless-function sprawl | Pricing logic must be one auditable unit, not scattered handlers. |
| Headless CMS + separate app | Cost data would traverse an extra system boundary — more surface to leak. |

The monolith keeps the **pricing engine and cost data in one trust boundary**, while module rules (§6) stop the public surface from ever reaching cost.

---

# 3. Architecture Principles

- **P1 — Cost-blind by construction.** The public surface *cannot* read cost; it isn't filtered out, it's structurally unreachable (§13).
- **P2 — Deterministic pricing.** One pure function is the sole source of price (§12); no price is computed anywhere else.
- **P3 — Config over code.** Routes, prices, cost inputs, permit rules are data, edited in admin; no redeploy to change a number (FR-CAT-04, FR-PRC-10).
- **P4 — Static-first public.** Itinerary pages are SSG/ISR; the backend can be down and the site still sells (NFR-AVAIL-01).
- **P5 — Least privilege everywhere.** RLS default-deny; the founder is the only privileged principal in v1.
- **P6 — Traceable.** Pricing-config and quote changes are audited (FR-ADM-04).

---

# 4. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | SSG/ISR + SSR + server actions in one app; server/client boundary maps cleanly to the cost boundary. |
| Hosting | **Vercel** | First-class Next.js; on-demand ISR revalidation; preview deploys. |
| Database | **PostgreSQL (Supabase)** | Views + RLS give a hard cost boundary at the data layer. |
| Auth | **Supabase Auth** | Single-admin now; role-ready later. |
| Storage | **Supabase Storage** | Public `media/` bucket via CDN; private encrypted `docs/` bucket for permit PII. |
| Payments | **Razorpay Payment Links** | No PCI scope; link per quote; webhook-driven status. |
| Email | **Resend** | Transactional acks, quotes, receipts. |
| Messaging | **wa.me deep links** | Primary human channel; no WhatsApp API in v1. |
| Analytics | **Plausible** | Cookieless, DPDP-friendly. |
| Lang/tooling | **TypeScript, ESLint (module-boundary rules), Vitest/Playwright** | Boundary lint + CI cost-leak test enforce P1/P2. |

---

# 5. System & Deployment Topology

- **Single Vercel project**, two logical surfaces routed within one Next.js app: `/(public)` and `/admin`.
- **Runtimes:** public itinerary pages render at build/ISR (Edge-cacheable); admin and server actions run on the Node runtime with DB access.
- **Environments:** `preview` (per-PR) → `staging` → `production`, each with an isolated Supabase project/branch.
- **Secrets** (DB keys, Razorpay, Resend) in Vercel env vars, never in the client bundle.

---

# 6. Application Structure & Module Boundaries

```
/src
  /modules
    /catalogue      → journeys, variants, days, media   (public-readable, cost-free)
    /pricing        → pricing engine + cost data         (SERVER-ONLY)
    /enquiry        → enquiry capture
    /quote          → quote lifecycle
    /booking        → booking + advance
    /payment        → razorpay integration
    /documents      → permit PII, DPDP consent
    /vendors        → vendors, permits, recce, homestays
    /notifications  → email + wa.me links
  /repos
    publicRepo.ts   → reads ONLY cost-blind views       (importable by public surface)
    adminRepo.ts    → full access                        (SERVER/ADMIN ONLY)
  /app
    /(public)       → SSG/ISR pages; may import publicRepo ONLY
    /admin          → SSR, auth-gated; may import adminRepo
```

**Enforced boundary rules (ESLint `no-restricted-imports` / boundaries plugin):**
- `/app/(public)/**` **must not** import `adminRepo`, `modules/pricing/cost*`, or any `Cost*` type.
- `modules/pricing` cost internals are not exported from the module's public barrel — only `computePublicQuote()` (sell-only) crosses out.
- Violations **fail the build** (§13, §27).

---

# 7. Data Model — Overview

Domains: **catalogue** (content, cost-free) · **pricing** (cost-bearing, server-only) · **enquiry → quote → booking → payment** · **vendors/permits/documents**. Cost lives only in the pricing domain; everything the public reads comes through the `packages_public` view. All tables carry RLS, default-deny.

---

# 8. Catalogue Schema (cost-free, public-readable)

```sql
clusters(id, name, base_city)

journeys(
  id, cluster_id → clusters,
  slug UNIQUE, title, duration_nights, duration_days,
  route_summary, best_window, brand_intro,
  permit_type, permit_last_verified,        -- freshness flag (FR-DOC-04)
  publish_state ENUM('draft','published','archived'),
  seo_title, seo_meta, og_image, hero_media,
  created_at, updated_at)

journey_variants(id, journey_id → journeys, name, season, route_override, notes)
journey_days(id, variant_id → journey_variants, day_no, title, body)
journey_items(id, variant_id, kind ENUM('inclusion','exclusion','highlight'), text, sort)
media_assets(id, journey_id, url, alt, sort)
redirects(id, from_slug, to_slug)           -- slug changes (FR-CAT-05)
```
No cost column exists anywhere in this domain.

---

# 9. Pricing Schema (cost-bearing — SERVER-ONLY, admin RLS)

```sql
cost_components(                             -- the confidential core
  id, variant_id → journey_variants,
  vehicle_tier ENUM('sedan','suv_single','suv_double'),
  min_pax, max_pax,
  stay_cost_pp_night, meals_cost_pp_night,
  permit_cost_pp, guide_cost_flat, misc_cost_flat, activity_cost_pp,
  homestay_owned BOOLEAN,                    -- owned-Jibhi flag (FR-PRC-04)
  homestay_marginal_cost_pp_night,          -- true cost when owned (OD-2: assumption)
  currency DEFAULT 'INR')

pricing_config(
  id, variant_id → journey_variants,
  margin_basis ENUM('on_cost','on_sell'),   -- 25% on cost | 20% on sell (FR-PRC-05)
  margin_rate NUMERIC,
  gst_rate NUMERIC DEFAULT 0.05,            -- (FR-PRC-06)
  advance_pct NUMERIC DEFAULT 0.40,
  price_version INT)                         -- bump invalidates caches

-- Cost-blind projection the public surface reads:
CREATE VIEW packages_public AS
SELECT j.id, j.slug, j.title, j.duration_nights, j.duration_days, j.cluster_id,
       v.id AS variant_id, v.name, v.season
FROM journeys j JOIN journey_variants v ON v.journey_id = j.id
WHERE j.publish_state = 'published';
-- NB: no cost, no margin, no marginal-cost column is selectable here.
```
Sell prices are **computed server-side** by the pricing engine (§12) and either materialised into a cost-free `public_prices` table or produced on demand for the public quote — never by exposing `cost_components`.

---

# 10. Enquiry → Quote → Booking → Payment Schema

```sql
consents(id, subject_contact, purpose, granted_at, withdrawn_at)     -- DPDP

enquiries(
  id, journey_id, name, phone, email, dates_pref, group_size,
  vehicle_pref, message, source_utm, consent_id → consents,
  status ENUM('new','quoted','won','lost'), created_at)

quotes(
  id, enquiry_id, variant_id, group_size, vehicle_tier,
  per_person_sell, group_total_sell, gst_amount, total_with_gst,
  inclusions_snapshot JSONB, terms_snapshot JSONB,
  price_version, validity_date,
  status ENUM('draft','sent','accepted','advance_paid','confirmed','lapsed'),
  version INT, created_at)                    -- immutable-on-send; edits → new version

bookings(id, quote_id, status, advance_amount, balance_amount, created_at)

payments(
  id, booking_id, razorpay_link_id, amount, status,
  method, paid_at, manual_note)               -- manual mark-as-paid (FR-PAY-04)
```
Quotes store **sell-only** figures. No quote row contains cost or margin.

---

# 11. Vendors, Permits, Documents & Ops Schema

```sql
vendors(
  id, name, type ENUM('ground_handler','driver_owner','homestay_host'),
  region, contact, rate_note,
  registered_seating_capacity INT,           -- V1 (blocking, vendor onboarding)
  last_verified)

permits(id, journey_id, permit_type, issuing_authority, cost_pp, last_verified)

traveller_documents(                          -- DPDP-governed PII
  id, booking_id, doc_type, storage_key,      -- points to encrypted docs/ bucket
  retention_until, consent_id → consents)

recce_budget(id, region, planned_min, planned_max, actual, notes)
homestay_alternates(id, village, host_name, capacity, contact, priority)  -- FR-TLS-04
audit_log(id, actor, entity, entity_id, action, before JSONB, after JSONB, at)
```

---

# 12. Pricing Engine (pure, deterministic — FR-PRC-08)

One function is the **sole** source of price. Same inputs → same output; no I/O, no clock, no randomness; fully unit-testable and versioned.

```ts
type VehicleTier = 'sedan' | 'suv_single' | 'suv_double';

interface PricingInput {
  cost: CostComponents;          // from cost_components (server-only)
  config: PricingConfig;         // margin basis/rate, gst, advance
  groupSize: number;             // 2..8
}

interface PublicQuote {          // the ONLY shape allowed across the public boundary
  vehicleTier: VehicleTier;
  perPersonSell: number;
  groupTotalSell: number;
  gstAmount: number;
  totalWithGst: number;
  tierTable: { groupSize: number; perPersonSell: number }[];  // e.g. 2/4/6/8
  advanceDue: number;
}

interface FullPricing extends PublicQuote {
  _cost: CostBreakdown;          // internal-only; never serialized outward
  _margin: number;
  _trueMargin: number;           // uses homestay_marginal_cost when owned
}

function computePrice(input: PricingInput): FullPricing;      // server-only
function toPublicQuote(f: FullPricing): PublicQuote;          // strips all _ fields
```

**Tiering rule (FR-PRC-02/03):** `groupSize ≤ 3 → sedan`; `4–6 → suv_single`; `7–8 → suv_double`. Flat costs (guide, misc) divide across the group; per-pax costs don't — so per-head barely improves 4→8, and the model shows it.

**Owned-homestay (FR-PRC-04):** when `homestay_owned = true`, the guest line uses the market stay rate (drives `perPersonSell`) while `_cost`/`_trueMargin` use `homestay_marginal_cost_pp_night`. Applied only where ShaSha owns the bed.

**Margin & GST:** `margin_basis` selects 25%-on-cost or 20%-on-sell; GST added as a separate line at `gst_rate`. Public output is pre-cost, post-margin, GST-explicit.

**Shared with FR-TLS-01:** the internal costing calculator calls `computePrice` directly (it may see `_cost`/`_trueMargin`); the public site and quotes call only `toPublicQuote`. One engine, two audiences.

---

# 13. Cost Confidentiality Architecture (NFR-SEC-01 — hard requirement)

Three independent layers; a breach must pass all three to leak.

**Layer 1 — Database.** Cost lives only in `cost_components`/`pricing_config`, both under **admin-only RLS**. The public role can read `packages_public` and published catalogue rows — neither carries a cost column. There is nothing to filter because there is nothing selectable.

**Layer 2 — Application.** `publicRepo` can query only cost-blind views; `adminRepo` holds full access. The pricing module exports only `toPublicQuote` output past its barrel. The public route tree may import `publicRepo` only. So even a coding mistake in a public page has no path to a cost value.

**Layer 3 — Build & CI.**
- **Boundary lint** (ESLint): public modules importing `adminRepo`, cost types, or pricing internals → **build fails**.
- **Cost-leak test** (CI-blocking, §27): crawls every public route and every public API/JSON response and asserts that no cost/margin field name or marginal-cost token appears. A single hit **fails the pipeline and blocks deploy**.

Result: cost confidentiality is a property of the system, not a runtime hope (P1).

---

# 14. Public Site & Rendering

- Itinerary pages `/journeys/[slug]` are **SSG with ISR**; publishing or a price-version bump triggers `revalidatePath('/journeys/[slug]')` (FR-CNT-01, FR-CAT-04).
- Enquiry form posts via a **server action** into the `enquiry` module; degrades to a `wa.me` link if the backend is unavailable (NFR-AVAIL-01).
- SEO: per-Journey metadata + `TouristTrip`/`Product` structured data (FR-CNT-02); OG images from `media/`.
- Media served from the public CDN bucket, optimised via Next Image.

---

# 15. Admin Surface

- `/admin`, SSR, auth-gated (§16). Manages catalogue, pricing config, enquiries, quotes, bookings, and the internal trackers (FR-TLS-*).
- The **only** place cost/margin/true-margin is visible. Reads via `adminRepo`.
- Quote action calls `computePrice` → renders full breakdown to the founder → persists sell-only to `quotes`.

---

# 16. Authentication & Authorization

- Supabase Auth; single **founder/admin** principal in v1, email + strong password + optional TOTP.
- RLS policies: `public` role → published catalogue + `packages_public` only; `admin` role → full.
- Server actions verify the session server-side before any `adminRepo` call.

---

# 17. Storage — Media & Documents

- `media/` — public, CDN-fronted, cost-free imagery (FR-CNT-03).
- `docs/` — **private, encrypted** bucket for permit/traveller PII; access only via signed, short-lived URLs from server actions; keyed rows in `traveller_documents` with `retention_until` (§24).

---

# 18. Payments — Razorpay Payment Links

- A **Payment Link** is created per accepted quote for the **40% advance** (FR-PAY-01); amount derived from `advance_pct`.
- **Webhook** updates `payments.status`; on success the booking moves to *Confirmed (advance paid)* (FR-PAY-02). Webhook signature verified server-side.
- App stores no card/PII; Razorpay is processor of record (FR-PAY-03). Manual mark-as-paid supported for bank transfers (FR-PAY-04).

---

# 19. Messaging & Notifications

- **Email (Resend):** enquiry acknowledgement, quote-sent, payment receipt (FR-COM-01), from a verified domain.
- **WhatsApp:** `wa.me` deep links pre-filled with the Journey name (FR-ENQ-02); primary human channel, no automated API in v1 (FR-COM-02).

---

# 20. Third-Party Integrations

Razorpay · Resend · wa.me · Plausible · Supabase Storage/CDN. **No integration receives cost-basis data.** Outbound payloads are constructed from sell-only / non-cost fields; a serialization allow-list guards each integration boundary.

---

# 21. API Design

- Public reads are page-level (server components) against `publicRepo`; a thin public JSON endpoint (if any) returns only `PublicQuote`/catalogue shapes.
- Mutations (enquiry, quote, booking, payment) are **server actions**, auth-checked, validated with Zod at the boundary.
- Response DTOs are explicit types; no `SELECT *` reaches a public surface.

---

# 22. Performance & Caching

- SSG/ISR public pages, Edge-cached; target LCP < 2.5s on 4G (NFR-PERF-01).
- ISR revalidation on publish/price-version change only — stable pages stay cached.
- Image optimisation + CDN; minimal client JS on itinerary pages.

---

# 23. Security

- Cost-blind architecture (§13); RLS default-deny; server-side session checks; signed URLs for private docs.
- Input validation (Zod), CSRF-safe server actions, honeypot + rate limit on enquiry (FR-ENQ-04).
- Secrets server-side only; dependency and secret scanning in CI.
- Webhook signature verification (Razorpay).

---

# 24. DPDP Act 2023 Compliance

- **Consent at collection** (`consents`): explicit, purpose-bound, timestamped; enquiry and permit-doc flows both write a consent row (FR-DOC-03).
- **Purpose limitation & retention:** `traveller_documents.retention_until` drives scheduled deletion; permit PII kept only as long as needed.
- **Data-subject rights:** access and erasure workflow in admin — locate by contact, export, and hard-delete PII + revoke consent.
- **Privacy notice** published; cookieless analytics (Plausible) avoids consent-banner friction.
- **Encryption:** PII encrypted at rest (NFR-SEC-02); `docs/` bucket private.

---

# 25. Observability

- Error monitoring on server actions and webhooks; structured logs (no PII, no cost in logs).
- Plausible for traffic + form/enquiry events (success metrics, §4 of PRD).
- Uptime + webhook-failure alerting to the founder.

---

# 26. Environments, CI/CD & Config

- **Branches → environments:** PR preview → staging → production, each on its own Supabase branch.
- **CI pipeline (must all pass to deploy):** typecheck → boundary lint → unit tests (pricing engine) → **cost-leak test** → build. Any failure blocks the deploy (§13, §27).
- **Migrations** versioned; `price_version` bump triggers targeted revalidation post-deploy.

---

# 27. Testing Strategy

| Layer | What | Gate |
|---|---|---|
| **Unit** | `computePrice` across group sizes 2–8, all vehicle tiers, both margin bases, owned vs partner homestay, GST — golden-file expected outputs | Blocks merge |
| **Boundary lint** | public modules cannot import cost/adminRepo | Blocks build |
| **Cost-leak (integration)** | crawl every public route + JSON response; assert zero cost/margin/marginal-cost tokens | **Blocks deploy** |
| **E2E (Playwright)** | enquiry → quote → advance-link happy path | Blocks release |
| **Webhook** | Razorpay signature + status transitions | Blocks release |

The **cost-leak test is the guardian of NFR-SEC-01** and never allowed to be skipped.

---

# 28. Backup & Disaster Recovery

- Supabase automated daily backups + point-in-time recovery on production.
- Storage buckets versioned; `docs/` backups encrypted.
- Public site is static/ISR — remains available for discovery and enquiry-to-WhatsApp even during a DB incident.
- Documented restore runbook; RPO ≤ 24h, RTO ≤ 4h for v1 scale.

---

# 29. Risks & Open Items

| Ref | Item | Impact | Status |
|---|---|---|---|
| **CB1** | Ladakh cost basis (₹29,050 reads as sell, not cost) — affects all 7 Ladakh/Zanskar products. Prices are config, so **no schema/architecture change needed**; but Ladakh pricing must not go live until reconciled | Data, not design | **Blocking (Ladakh pricing)** |
| **V1** | `vendors.registered_seating_capacity` — now a schema field; needed to validate vehicle-tier / pax logic per partner | Vendor onboarding + tiering accuracy | **Blocking (vendor onboarding)** |
| OD-1 | `pricing_config.margin_basis` must be set per variant before any quote issues | Wrong margin if unset | Open |
| OD-2 | `homestay_marginal_cost_pp_night` (~₹700) is an assumption driving `_trueMargin` | Margin overstated if wrong | Open |
| OD-3 | Business Plan vs per-itinerary costing disagree on 4/6 Ladakh circuits (rounding) | Minor price drift | Open |
| R-1 | Cost leak via a new integration or careless public query | Model exposure | Mitigated by §13 three layers + CI |
| R-2 | ISR staleness after a price change | Old price shown | Mitigated by `revalidatePath` on price-version bump |
| R-3 | Razorpay webhook missed/duplicated | Wrong booking status | Mitigated by idempotent handler + manual mark-as-paid |
| R-4 | Permit-rule drift stated as fact | Group stranded | Mitigated by `last_verified` freshness flag + re-verify before quote |

---

*ShaSha Journeys — internal architecture document. Implements PRD v1.1. Cost confidentiality is a structural property of this design, not a runtime filter; the pricing engine is the single, deterministic, auditable source of price.*
