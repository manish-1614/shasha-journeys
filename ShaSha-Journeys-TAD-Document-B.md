# ShaSha Journeys — Technical Architecture Document
## Document B · Web Application & Internal Operating Tools

| | |
|---|---|
| **Version** | 1.0 (Draft) |
| **Date** | 12 August 2026 |
| **Owner** | Abhishek Saha, Founder |
| **Status** | For review |
| **Companion** | Document A — Product Requirements |

---

# 1. Document Control

Implements Document A. Requirement IDs (`FR-`, `NFR-`) are referenced throughout so every architectural choice traces to a product requirement.

| Sections | Covers |
|---|---|
| 2–6 | Principles, stack, system and application structure |
| 7–11 | Data model and database design |
| 12–13 | Pricing engine and cost confidentiality |
| 14–20 | Public site, admin, auth, storage, payments, messaging |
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
│  Next.js Application (Vercel Edge + Node runtime)       │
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
      │  + views: packages_public (no cost)     │
      │  + RLS on every table                   │
      └─────────────────┬───────────────────────┘
                        │
      ┌─────────────────▼───────────────────────┐
      │  Object Storage (private buckets)        │
      │  media/ (public CDN) · docs/ (encrypted) │
      └──────────────────────────────────────────┘

External: Razorpay · Resend (email) · wa.me · Plausible
```

## 2.1 Why a modular monolith

| Alternative | Rejected because |
|---|---|
| Microservices | One operator, 200 enquiries/month. Operational overhead with no benefit |
| Headless CMS + separate frontend | Adds a vendor, a sync problem, and monthly cost for 10 packages |
| Serverless functions only | Pricing engine and quote generation need shared domain code |
| No-code (Webflow + Airtable) | Cannot enforce FR-046 cost confidentiality or FR-034 margin blocking |

Module boundaries are enforced in code (import rules, separate repositories) so any module can be extracted later without a rewrite.

---

# 3. Guiding Principles

| # | Principle | Consequence |
|---|---|---|
| P1 | **SEO is the acquisition strategy** | Public pages are statically generated HTML. No client-side data fetching for indexable content |
| P2 | **Cost data never leaves the server** | Enforced by database view + separate repository, not by response filtering |
| P3 | **Prices are data, not code** | Every rate editable in admin. No deploy to change a price |
| P4 | **Fail closed on publication** | A package is invisible unless explicitly `published` |
| P5 | **Identity documents are radioactive** | Encrypted, access-logged, auto-deleted. Treated as the highest-risk asset in the system |
| P6 | **Build for one operator** | No role hierarchy, no workflow engine, no approval chains at MVP |
| P7 | **Boring technology** | Proven stack. Novelty budget spent on the pricing engine, nowhere else |

---

# 4. Technology Stack

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | Next.js 15 (App Router), TypeScript | SSG + SSR + API in one deployable. Best-in-class SEO story |
| **Database** | PostgreSQL via **Supabase** | Managed Postgres, RLS, storage and auth in one service |
| **ORM** | Prisma | Type-safe queries; explicit `select` makes cost-blindness auditable |
| **Storage** | Supabase Storage | Private buckets, signed URLs, server-side encryption |
| **Auth** | Supabase Auth | Admin only at MVP. 2FA available for V1.1 |
| **Hosting** | **Vercel** | Native Next.js, edge CDN, ISR support, preview deployments |
| **Payments** | **Razorpay** | Payment Links API. India-native, UPI-first |
| **Email** | Resend | Transactional, React Email templates, good deliverability |
| **PDF** | React-PDF (`@react-pdf/renderer`) | Server-rendered quote PDFs, shares brand components |
| **Analytics** | Plausible | Cookieless — no consent banner, DPDP-friendly (NFR-23) |
| **Validation** | Zod | Single schema shared by form, API and database boundary |
| **Styling** | Tailwind CSS | Fast, consistent, no runtime cost |

## 4.1 Estimated running cost

| Service | Tier | ₹/month |
|---|---|---|
| Vercel | Pro | ~1,700 |
| Supabase | Pro | ~2,100 |
| Domain + email | — | ~500 |
| Plausible | Starter | ~800 |
| Razorpay | 2% per transaction | variable |
| **Fixed total** | | **~₹5,100/month (~₹61k/year)** |

Comfortably inside the ₹3.1–6.6L Year 1 budget. Free tiers cover Phases 0–2.

## 4.2 Alternative considered

**Astro** for the public site would produce marginally leaner pages. Rejected: it splits the codebase in two, and Next.js ISR already delivers static HTML. Not worth the fragmentation for one operator.

---

# 5. System Context

| External system | Direction | Data crossing the boundary |
|---|---|---|
| Razorpay | Out + webhook in | Amount, order ID, booking reference. **No card data touches ShaSha** (NFR-24) |
| Resend | Out | Recipient email, template payload |
| WhatsApp (`wa.me`) | Out | Pre-filled message text only. No API, no PII stored externally |
| Plausible | Out | Page views. No cookies, no personal identifiers |
| Permit authorities | **Manual** | Offline. No API exists (FR-102) |

---

# 6. Application Architecture

## 6.1 Module map

```
src/
├── app/
│   ├── (public)/          # SSG/ISR — itineraries, pricing, legal
│   ├── (admin)/           # SSR, auth-gated
│   └── api/               # webhooks, form handlers
├── modules/
│   ├── catalogue/         # packages, itinerary days, media
│   ├── pricing/           # cost model, engine, tiers  ⚠️ server-only
│   ├── enquiry/
│   ├── quote/
│   ├── booking/
│   ├── payment/
│   ├── documents/         # ⚠️ server-only, encrypted
│   ├── vendors/
│   └── notifications/
├── lib/
│   ├── db/
│   │   ├── publicRepo.ts  # cost-blind by construction
│   │   └── adminRepo.ts   # full access
│   ├── auth/
│   └── validation/
└── components/
```

## 6.2 Enforced boundaries

ESLint `no-restricted-imports` prevents any file under `app/(public)/` from importing `modules/pricing`, `modules/documents`, or `lib/db/adminRepo`. **A cost leak becomes a build failure, not a code review miss.**

---

# 7. Data Model — Catalogue

```sql
CREATE TYPE package_status AS ENUM ('draft','recce_blocked','published','archived');
CREATE TYPE difficulty_tier AS ENUM ('comfort','explorer','deep');

CREATE TABLE verticals (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,              -- 'Ladakh & Zanskar'
  slug          text UNIQUE NOT NULL,
  meal_policy   jsonb NOT NULL              -- {breakfast:true,lunch:false,dinner:true}
);

CREATE TABLE packages (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vertical_id         uuid NOT NULL REFERENCES verticals(id),
  name                text NOT NULL,
  slug                text UNIQUE NOT NULL,
  nights              int  NOT NULL CHECK (nights > 0),
  days                int  NOT NULL CHECK (days = nights + 1),
  base_city           text NOT NULL,
  end_city            text NOT NULL,
  difficulty          difficulty_tier NOT NULL,
  status              package_status NOT NULL DEFAULT 'draft',
  display_price_from  numeric(10,2),        -- FR-008: manual, GST-inclusive
  season_start_month  int CHECK (season_start_month BETWEEN 1 AND 12),
  season_end_month    int CHECK (season_end_month BETWEEN 1 AND 12),
  summary             text,
  seo_title           text,
  seo_description     text,
  created_at          timestamptz DEFAULT now(),
  updated_at          timestamptz DEFAULT now()
);

CREATE TABLE itinerary_days (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id      uuid NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  day_number      int  NOT NULL,
  title           text NOT NULL,
  narrative       text,
  overnight_at    text,
  altitude_m      int,
  drive_hours     numeric(3,1),
  meals_included  jsonb,
  UNIQUE (package_id, day_number)
);

CREATE TABLE package_media (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id  uuid NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  storage_key text NOT NULL,
  alt_text    text NOT NULL,           -- FR-010: required
  caption     text,
  is_hero     boolean DEFAULT false,
  sort_order  int DEFAULT 0
);
```

**`display_price_from` is deliberately a plain column, not a computed value** (FR-008). It must survive a cost-model change without silently shifting the advertised price.

---

# 8. Data Model — Pricing

```sql
CREATE TYPE cost_basis AS ENUM ('per_pax','group_fixed');
CREATE TYPE price_tier AS ENUM ('A','B');   -- A = 4–5 pax, B = 6–8 pax

CREATE TABLE cost_models (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id        uuid NOT NULL REFERENCES packages(id),
  version           int  NOT NULL,
  vehicle_day_rate  numeric(10,2) NOT NULL,
  buffer_pct        numeric(5,2) DEFAULT 17.5,  -- FR-041 supplier buffer
  effective_from    date NOT NULL,
  is_current        boolean DEFAULT true,
  notes             text,
  UNIQUE (package_id, version)
);

CREATE TABLE cost_components (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  cost_model_id  uuid NOT NULL REFERENCES cost_models(id) ON DELETE CASCADE,
  label          text NOT NULL,          -- 'Accommodation', 'Trip lead', 'Oxygen'
  basis          cost_basis NOT NULL,
  amount         numeric(10,2) NOT NULL,
  per_day        boolean DEFAULT false,  -- trip lead ₹1,200/day
  sort_order     int DEFAULT 0
);

CREATE TABLE package_prices (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id       uuid NOT NULL REFERENCES packages(id),
  tier             price_tier NOT NULL,
  list_price       numeric(10,2) NOT NULL,   -- FR-030 AUTHORITATIVE
  gst_inclusive    boolean DEFAULT true,
  effective_from   date NOT NULL,
  UNIQUE (package_id, tier, effective_from)
);

CREATE TABLE pricing_config (
  key    text PRIMARY KEY,
  value  numeric(10,2) NOT NULL
);
-- gst_rate 5.00 · margin_floor_warn 15.00 · margin_floor_block 12.00
-- vehicle_capacity 5 · min_group 4 · max_group 8
```

> **`list_price` is a stored column, never derived.** This is the schema-level expression of FR-030 — the system cannot fall back to cost-plus even if application code is wrong.

---

# 9. Data Model — Enquiry, Quote, Booking

```sql
CREATE TYPE enquiry_status AS ENUM
  ('new','contacted','quoted','negotiating','won','lost','spam');
CREATE TYPE booking_status AS ENUM
  ('pending','confirmed','cancelled','rescheduled','completed');
CREATE TYPE payment_status AS ENUM
  ('pending','advance_paid','fully_paid','refunded','partially_refunded');

CREATE TABLE enquiries (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference           text UNIQUE NOT NULL,      -- ENQ-2026-0001
  package_id          uuid REFERENCES packages(id),
  group_size          int  NOT NULL CHECK (group_size BETWEEN 4 AND 8),
  preferred_month     text,
  preferred_date_from date,
  base_city           text,
  lead_name           text NOT NULL,
  lead_phone          text NOT NULL,
  lead_email          text NOT NULL,
  has_foreign_nationals boolean DEFAULT false,   -- FR-052 → PAP
  constraints_note    text,
  source              text,
  status              enquiry_status DEFAULT 'new',
  loss_reason         text,
  created_at          timestamptz DEFAULT now()
);

CREATE TABLE quotes (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference         text UNIQUE NOT NULL,        -- QT-2026-0001-v1
  enquiry_id        uuid NOT NULL REFERENCES enquiries(id),
  version           int  NOT NULL DEFAULT 1,
  package_id        uuid NOT NULL REFERENCES packages(id),
  group_size        int  NOT NULL,
  tier              price_tier NOT NULL,
  vehicle_count     int  NOT NULL,
  price_per_person  numeric(10,2) NOT NULL,
  group_total       numeric(10,2) NOT NULL,
  gst_amount        numeric(10,2) NOT NULL,
  -- server-only, never serialised to client:
  computed_cost_pp  numeric(10,2) NOT NULL,
  computed_margin   numeric(5,2)  NOT NULL,
  cost_model_id     uuid REFERENCES cost_models(id),   -- FR-040
  valid_until       date NOT NULL,
  issued_at         timestamptz,
  pdf_key           text,
  UNIQUE (enquiry_id, version)
);

CREATE TABLE bookings (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference          text UNIQUE NOT NULL,       -- BK-2026-0001
  quote_id           uuid NOT NULL REFERENCES quotes(id),
  status             booking_status DEFAULT 'pending',
  payment_status     payment_status DEFAULT 'pending',
  departure_date     date NOT NULL,
  balance_due_date   date GENERATED ALWAYS AS (departure_date - INTERVAL '15 days') STORED,
  -- FR-071: lead booker contracting
  terms_accepted_at  timestamptz,
  terms_accepted_ip  inet,
  terms_quote_version int,
  created_at         timestamptz DEFAULT now()
);

CREATE TABLE payments (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id         uuid NOT NULL REFERENCES bookings(id),
  amount             numeric(10,2) NOT NULL,
  kind               text NOT NULL,   -- advance | balance | refund
  method             text NOT NULL,   -- razorpay | bank_transfer | upi
  razorpay_payment_id text,
  received_at        timestamptz,
  notes              text
);
```

**`balance_due_date` is a generated column** — FR-074 becomes a database guarantee rather than application logic that could be bypassed.

---

# 10. Data Model — Documents, Permits, Operations

```sql
CREATE TABLE travellers (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id  uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  full_name   text NOT NULL,
  is_lead     boolean DEFAULT false,
  nationality text,
  age         int
);

CREATE TABLE consents (                      -- FR-095
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id    uuid NOT NULL REFERENCES bookings(id),
  purpose       text NOT NULL,               -- 'ILP permit application'
  retention_days int  NOT NULL DEFAULT 90,
  granted_at    timestamptz NOT NULL,
  granted_ip    inet,
  withdrawn_at  timestamptz
);

CREATE TABLE documents (                     -- FR-096/097
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  traveller_id  uuid NOT NULL REFERENCES travellers(id) ON DELETE CASCADE,
  consent_id    uuid NOT NULL REFERENCES consents(id),
  doc_type      text NOT NULL,               -- aadhaar | passport | photo
  storage_key   text NOT NULL,               -- private bucket
  uploaded_at   timestamptz DEFAULT now(),
  delete_after  date NOT NULL,               -- auto-purge date
  deleted_at    timestamptz
);

CREATE TABLE document_access_log (           -- FR-099
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id  uuid NOT NULL REFERENCES documents(id),
  accessed_by  uuid NOT NULL,
  purpose      text NOT NULL,
  accessed_at  timestamptz DEFAULT now()
);

CREATE TABLE permit_requirements (           -- FR-102
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id     uuid NOT NULL REFERENCES packages(id),
  permit_type    text NOT NULL,              -- ILP | PAP | DM_Pithoragarh
  authority      text NOT NULL,
  lead_time_days int  NOT NULL,
  applies_to     text NOT NULL,              -- all | foreign_nationals
  documents_required text[],
  last_verified  date NOT NULL,              -- ⚠️ staleness tracking
  notes          text
);

CREATE TABLE vendors (                       -- FR-123
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  kind          text NOT NULL,               -- vehicle | homestay | ground_handler
  location      text,
  contact_phone text,
  day_rate      numeric(10,2),
  registered_seating_capacity int,           -- 🔴 V1 blocking field
  agreement_status text,
  last_verified date
);

CREATE TABLE homestay_alternates (           -- FR-126
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  village        text NOT NULL,              -- Lingshed, Photoksar, Gunji
  primary_vendor uuid REFERENCES vendors(id),
  alternate_vendor uuid REFERENCES vendors(id),
  capacity_pax   int,
  notes          text
);
```

> **`permit_requirements.last_verified` is not decoration.** The admin dashboard raises a warning when any row exceeds 90 days, because a stale ILP rule means a group stopped at a checkpost.

---

# 11. Database Design Conventions

| Convention | Detail |
|---|---|
| Primary keys | `uuid` via `gen_random_uuid()` — no sequential ID leakage |
| Money | `numeric(10,2)` — never floating point |
| Timestamps | `timestamptz`, UTC stored, IST rendered |
| Soft delete | Only where audit requires it (documents, bookings) |
| References | Human-readable, sequential per year: `ENQ-2026-0001` |
| Migrations | Prisma Migrate, versioned in git, forward-only |
| RLS | Enabled on **every** table. Default deny |

## 11.1 Indexes

```sql
CREATE INDEX idx_packages_status_slug ON packages(status, slug) WHERE status = 'published';
CREATE INDEX idx_enquiries_status_created ON enquiries(status, created_at DESC);
CREATE INDEX idx_bookings_departure ON bookings(departure_date) WHERE status = 'confirmed';
CREATE INDEX idx_documents_purge ON documents(delete_after) WHERE deleted_at IS NULL;
```

---

# 12. Pricing Engine

A **pure, deterministic function** with no I/O — trivially testable and independently verifiable.

```typescript
// modules/pricing/engine.ts — SERVER ONLY

export type CostBreakdown = {
  tier: 'A' | 'B';
  vehicleCount: number;
  perPaxComponents: LineItem[];
  groupFixedComponents: LineItem[];
  costPerPax: number;
  trueCostPerPax: number;      // buffer removed
};

export function resolveTier(groupSize: number) {
  if (groupSize < 4 || groupSize > 8) throw new GroupSizeError(groupSize);
  return {
    tier: groupSize <= 5 ? 'A' : 'B',
    vehicleCount: groupSize <= 5 ? 1 : 2,   // FR-020
  } as const;
}

export function computeCost(
  model: CostModel, days: number, groupSize: number
): CostBreakdown {
  const { tier, vehicleCount } = resolveTier(groupSize);

  const vehicleTotal = model.vehicleDayRate * days * vehicleCount;

  const groupFixed = model.components
    .filter(c => c.basis === 'group_fixed')
    .map(c => ({ label: c.label, total: c.perDay ? c.amount * days : c.amount }));

  const groupFixedTotal =
    vehicleTotal + groupFixed.reduce((s, c) => s + c.total, 0);

  const perPaxTotal = model.components
    .filter(c => c.basis === 'per_pax')
    .reduce((s, c) => s + (c.perDay ? c.amount * days : c.amount), 0);

  const costPerPax = perPaxTotal + groupFixedTotal / groupSize;

  return {
    tier, vehicleCount,
    perPaxComponents: /* … */ [],
    groupFixedComponents: [{ label: 'Vehicle', total: vehicleTotal }, ...groupFixed],
    costPerPax,
    trueCostPerPax: costPerPax / (1 + model.bufferPct / 100),
  };
}

export function evaluateMargin(listPrice: number, cost: number, cfg: PricingConfig) {
  const base = listPrice / (1 + cfg.gstRate / 100);
  const margin = ((base - cost) / base) * 100;
  return {
    margin,
    status: margin < cfg.marginFloorBlock ? 'BLOCKED'
          : margin < cfg.marginFloorWarn  ? 'WARN'
          : 'OK',
    costPlusSuggestion: cost / (1 - 0.20) * (1 + cfg.gstRate / 100),  // FR-035
  } as const;
}
```

## 12.1 The critical constraint

**`evaluateMargin` validates. It never sets a price.** `listPrice` always arrives from `package_prices.list_price` or a manual override. There is no code path where the engine computes the selling price from cost.

Quote issuance calls `evaluateMargin` and **refuses on `BLOCKED`** (FR-034).

---

# 13. 🔴 Cost & Margin Confidentiality

FR-046/047 demand enforcement at the **query layer**, not response filtering. Three independent layers:

## Layer 1 — Database view

```sql
CREATE VIEW packages_public AS
SELECT id, vertical_id, name, slug, nights, days, base_city, end_city,
       difficulty, display_price_from, summary, seo_title, seo_description,
       season_start_month, season_end_month
FROM packages
WHERE status = 'published';          -- FR-003 fail-closed
```

The view has **no cost columns to select**. A leak is structurally impossible, not merely prevented.

## Layer 2 — Segregated repositories

```typescript
// lib/db/publicRepo.ts — the only module public routes may import
export const publicRepo = {
  getPackage: (slug: string) =>
    db.$queryRaw`SELECT * FROM packages_public WHERE slug = ${slug}`,
  listPackages: () =>
    db.$queryRaw`SELECT * FROM packages_public ORDER BY nights`,
};
```

`publicRepo` never touches `cost_models`, `cost_components`, or the base `packages` table.

## Layer 3 — Build-time lint

ESLint blocks imports of `modules/pricing`, `modules/documents` and `adminRepo` from `app/(public)/**`. **A violation fails CI.**

## 13.1 Test

```typescript
test('public package payload contains no cost fields', async () => {
  const pkg = await publicRepo.getPackage('niti-valley');
  const forbidden = ['cost','margin','vehicle_day_rate','list_price','buffer'];
  const json = JSON.stringify(pkg).toLowerCase();
  forbidden.forEach(f => expect(json).not.toContain(f));
});
```

Runs on every build against every published package.

---

# 14. Public Site & Rendering

| Route | Strategy | Revalidate |
|---|---|---|
| `/` | SSG | 24h |
| `/journeys` | SSG | 24h |
| `/journeys/[slug]` | **SSG + ISR** | 24h, on-demand on publish |
| `/pricing` | SSG | 24h |
| `/about`, legal | SSG | 7d |
| `/enquire` | SSG shell + server action | — |

**On-demand revalidation** fires when a package is published or `display_price_from` changes — `revalidatePath('/journeys/[slug]')`. Price edits go live in seconds without a deploy (P3).

## 14.1 Enquiry submission

React Server Action — no client-side API key, no exposed endpoint. Zod-validated on the server, honeypot field, IP rate limit of 5/hour (FR-057). **No CAPTCHA** — unacceptable friction on a low-volume, high-value form.

---

# 15. SEO Implementation

| Requirement | Implementation |
|---|---|
| FR-110 Indexable without JS | SSG. Content in initial HTML |
| FR-111 Per-page metadata | Next.js `generateMetadata` from package record |
| FR-112 Structured data | JSON-LD `TouristTrip` with `offers.priceSpecification` = `display_price_from` |
| FR-115 Sitemap | `app/sitemap.ts` querying `packages_public` — unpublished routes structurally absent |
| FR-117 Images | `next/image`, AVIF/WebP, explicit dimensions to protect CLS |

```typescript
// JSON-LD — from-price only, never tier pricing
{
  "@type": "TouristTrip",
  "name": pkg.name,
  "itinerary": { "@type": "ItemList", "numberOfItems": pkg.days },
  "offers": {
    "@type": "Offer",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "minPrice": pkg.display_price_from,
      "priceCurrency": "INR",
      "valueAddedTaxIncluded": true
    }
  }
}
```

`minPrice` — not `price` — because the actual figure is quoted per group. Misrepresenting it invites a Search Console structured-data penalty.

---

# 16. Admin Console

Route group `app/(admin)/`, all SSR, all auth-gated by middleware.

| Route | Purpose |
|---|---|
| `/admin` | Dashboard — new enquiries, expiring quotes, balances due, stale permits |
| `/admin/enquiries` | Inbox, filterable |
| `/admin/enquiries/[id]` | Detail + quote builder |
| `/admin/pricing` | Calculator — package × group size → cost, margin, suggestion |
| `/admin/packages` | Content, pricing, status, media |
| `/admin/bookings` | Bookings, payments, documents |
| `/admin/vendors` | Vendor and ground-handler tracker |
| `/admin/permits` | Permit requirements and per-booking status |
| `/admin/recce` | Recce budget tracker |

## 16.1 Quote builder — margin indicator

```
Package: Niti Valley · Group: 6 · Tier B · 2 vehicles

  Cost/person        ₹33,267        (true: ₹28,313)
  List price         ₹43,700  [edit]
  ─────────────────────────────────────
  Margin             20.0%  ✅ OK
  At 20% GM this would be ₹43,700
  ─────────────────────────────────────
                             [ Issue Quote ]
```

Below 15% the badge turns amber. Below 12% the issue button disables (FR-034).

---

# 17. Authentication & Authorization

| Concern | MVP | V1.1 |
|---|---|---|
| Admin auth | Supabase Auth, email + password | + TOTP 2FA |
| Session | HTTP-only secure cookie, 7-day expiry | |
| Route protection | Next.js middleware on `/admin/*` | |
| Customer auth | **None** — quotes accessed by signed token link | Optional portal |
| RLS | `auth.role() = 'authenticated'` on operational tables; anon read only on `packages_public` | Per-role policies |

Quote links carry a signed, expiring token (`valid_until` + 7 days). No login for organisers — friction with no benefit at this volume.

---

# 18. File Storage & Encryption

| Bucket | Access | Contents |
|---|---|---|
| `media` | Public, CDN | Trip photography |
| `documents` | **Private** | Aadhaar, passport, photos |
| `quotes` | **Private** | Generated PDFs |

## 18.1 Identity documents (FR-096)

1. Upload via authenticated server action — **never direct-to-bucket from browser**
2. Stored in a private bucket, Supabase server-side encryption at rest
3. Retrieved only via short-lived signed URLs (5 min TTL)
4. Every access writes `document_access_log` (FR-099)
5. Nightly job purges rows past `delete_after` and deletes the object (FR-097)

```sql
-- nightly purge
UPDATE documents SET deleted_at = now()
WHERE delete_after < CURRENT_DATE AND deleted_at IS NULL
RETURNING storage_key;   -- caller deletes objects
```

---

# 19. Payment Integration

**Razorpay Payment Links** — not Checkout. No inventory, no cart, and it keeps card data entirely off ShaSha infrastructure (NFR-24).

```
Quote accepted
  → create Payment Link (20% of group_total)   FR-073
  → send link by email + WhatsApp
  → customer pays on Razorpay-hosted page
  → webhook payment.captured
  → verify HMAC signature
  → insert payments row, set booking advance_paid
  → send receipt
```

| Control | Implementation |
|---|---|
| Webhook auth | HMAC-SHA256 against `RAZORPAY_WEBHOOK_SECRET`. Reject on mismatch |
| Idempotency | Unique index on `razorpay_payment_id` |
| Reconciliation | Daily job compares Razorpay settlements to `payments` |
| Manual payments | Recorded with `method = bank_transfer` (FR-079) |

---

# 20. Notifications

Resend + React Email. All templates share the brand system with the quote PDF.

| Trigger | Mechanism |
|---|---|
| Enquiry received / acknowledged | Immediate, on server action |
| Quote issued | Immediate, PDF attached |
| Balance reminders D-20/17/15 | **Vercel Cron**, daily 09:00 IST |
| Permit documents outstanding | Vercel Cron |
| Document purge | Vercel Cron, daily 02:00 IST |

WhatsApp at MVP is `wa.me` deep links with pre-filled text — **no message content leaves ShaSha's control**, and no Business API onboarding is needed (FR-054).

---

# 21. API Design

Minimal external surface — most data flows through Server Components and Server Actions.

| Endpoint | Method | Auth |
|---|---|---|
| `/api/webhooks/razorpay` | POST | HMAC signature |
| `/api/quotes/[token]` | GET | Signed token |
| `/api/quotes/[token]/pdf` | GET | Signed token |
| `/api/revalidate` | POST | Internal secret |

**No public REST API for packages.** Content reaches the browser as rendered HTML — which is also what P1 requires for SEO.

---

# 22. Caching & Performance

| Layer | Strategy |
|---|---|
| Static pages | Vercel Edge CDN, ISR 24h |
| Images | `next/image` + CDN, AVIF/WebP |
| Database | Prisma connection pooling via Supabase pgBouncer |
| Admin | No caching — always fresh |
| Pricing engine | Pure function, memoised per request |

**Budget:** LCP < 2.0s on 4G (NFR-01), JS < 100KB gzipped on itinerary pages. Enforced by Lighthouse CI on every PR.

---

# 23. Security Architecture

| Control | Implementation |
|---|---|
| Transport | HTTPS enforced, HSTS preload |
| Headers | CSP, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy |
| Input | Zod at every boundary |
| SQL injection | Prisma parameterised queries only |
| XSS | React escaping; no `dangerouslySetInnerHTML` on user content |
| Rate limiting | Enquiry 5/hr/IP; admin login 10/hr/IP |
| Secrets | Vercel environment variables; never committed (NFR-28) |
| Dependencies | Dependabot + `npm audit` in CI |
| RLS | Default deny on every table |

---

# 24. DPDP Act 2023 Implementation

| Obligation | Implementation |
|---|---|
| Notice & consent | Itemised consent screen before upload; `consents` row with purpose, retention, IP, timestamp |
| Purpose limitation | `consents.purpose` names the specific permit |
| Storage limitation | `documents.delete_after`; nightly automated purge |
| Right to erasure | Admin deletion action + `withdrawn_at`; cascade to storage |
| Security safeguards | Private bucket, encryption at rest, signed URLs, access log |
| Breach notification | Incident runbook; contact path documented |
| Third-party sharing | Privacy notice names ground handlers and permit offices |

**ShaSha is a Data Fiduciary.** This module is not optional and cannot be deferred past Phase 3.

---

# 25. Observability

| Signal | Tool |
|---|---|
| Errors | Sentry — server and client |
| Uptime | Vercel monitoring + external ping |
| Traffic | Plausible (cookieless) |
| Database | Supabase dashboard, slow-query log |
| Business alerts | Email to founder: quote blocked on margin, webhook failure, stale permit rule >90 days |

---

# 26. Environments & Deployment

| Env | Branch | Database | Purpose |
|---|---|---|---|
| Local | any | Local Postgres / Supabase branch | Development |
| Preview | PR | Supabase branch | Review per PR |
| Production | `main` | Supabase production | Live |

Deploy on merge to `main`. Migrations run before deploy. **Rollback = Vercel instant rollback + forward-fix migration** — never a down-migration in production.

---

# 27. Testing Strategy

| Level | Scope | Tool |
|---|---|---|
| Unit | **Pricing engine — every group size 4–8 × every package** | Vitest |
| Unit | Margin evaluation, tier resolution, GST | Vitest |
| Integration | Enquiry → quote → booking → payment | Vitest + test DB |
| **Security** | **Cost-leak test (§13.1) on every published package** | Vitest, CI-blocking |
| E2E | Enquiry submission, admin quote issue | Playwright |
| Performance | Lighthouse CI, budgets enforced | CI |
| Webhook | Razorpay signature verification, replay | Vitest |

**The pricing engine and the cost-leak test are the two suites that must never be skipped.** One protects margin, the other protects the business model.

---

# 28. Backup & Disaster Recovery

| Asset | Backup | RPO | RTO |
|---|---|---|---|
| Database | Supabase daily automated, 30-day retention (NFR-09) | 24h | 4h |
| Documents | Bucket versioning | 24h | 4h |
| Media | Bucket versioning + local originals | 7d | 24h |
| Code | GitHub | 0 | 1h |

**Quarterly restore drill.** An untested backup is not a backup.

---

# 29. Technical Risks & Open Items

## 29.1 Risks

| # | Risk | Mitigation |
|---|---|---|
| T1 | Cost data leaks to client | Three independent layers (§13) + CI-blocking test |
| T2 | Price edited without revalidation | On-demand `revalidatePath` on save; nightly ISR fallback |
| T3 | Razorpay webhook missed | Daily reconciliation job |
| T4 | Document purge job fails silently | Alert on job failure; weekly audit of overdue rows |
| T5 | Prisma/Supabase pooling under cron load | pgBouncer transaction mode; cap concurrency |
| T6 | Stale permit rules | `last_verified` + 90-day dashboard warning |
| T7 | Vendor lock-in (Supabase) | Plain PostgreSQL; portable. Auth and storage are the coupled parts |

## 29.2 Open technical decisions

| # | Item |
|---|---|
| TD1 | Confirm Supabase over self-hosted Postgres + S3 |
| TD2 | PDF generation — React-PDF vs headless Chromium (fidelity vs cold-start) |
| TD3 | Quote link token lifetime — `valid_until + 7d`? |
| TD4 | Document retention default — 90 days post-trip confirmed? |
| TD5 | Preview environments — Supabase branching cost at Pro tier |

## 29.3 Product decisions blocking implementation

**CB1** Ladakh cost basis · **V1** registered seating capacity (`vendors.registered_seating_capacity`, and `pricing_config.vehicle_capacity = 5` depends on it) · **PR1** list-price engine model — §12 assumes yes · **PR5** GST display · **T2** difficulty tier labels — `difficulty_tier` enum assumes Comfort/Explorer/Deep

---

**End of Document B.**
