# ShaSha Journeys — Product Requirements Document
## Document A · Web Application & Internal Operating Tools

| | |
|---|---|
| **Version** | 1.0 (Draft) |
| **Date** | 12 August 2026 |
| **Owner** | Abhishek Saha, Founder |
| **Status** | For review |
| **Companion** | Document B — Technical Architecture (v1.0, complete) |

> **Pricing note.** Every price in this document is illustrative. The Ladakh cost basis is under reconciliation (see `ShaSha-Journeys-CRITICAL-Cost-Basis-Discrepancy.md`). **This does not block the specification** — prices are configuration data, never hardcoded. The pricing *rules* below are confirmed and stable.

---

# 1. Document Control

| Section | Covers |
|---|---|
| 2–5 | Why we're building, what success looks like, what's in and out |
| 6–7 | Who uses it and how |
| 8–13 | Core functional domains — catalogue, pricing, enquiry, quote, booking, cancellation |
| 14–18 | Compliance, content, admin, comms, reporting |
| 19–21 | Non-functional, security, integrations |
| 22–24 | Phasing, risk, open decisions |

**Requirement IDs:** `FR-` functional, `NFR-` non-functional. **Priority:** M (Must) · S (Should) · C (Could) · W (Won't, this release).

---

# 2. Executive Summary

ShaSha Journeys is a pre-launch small-group Himalayan travel operator running fully custom trips across two geographies — Ladakh/Zanskar (Manali and Leh based) and the Kumaon–Garhwal border circuits (Haldwani and Rishikesh based). Ten products, 5N/6D to 12N/13D, sold exclusively to **pre-formed private groups of 4–8**.

The product is **not an online booking engine.** Trips are custom, departures are not fixed, and there is no seat inventory to sell. What the business needs is:

1. A **discovery and trust surface** — SEO-led itinerary pages that win long-tail search and convert an organiser into an enquiry.
2. An **enquiry-to-quote pipeline** — capture group details, compute a price from a governed cost model, issue a branded quote, collect an advance.
3. **Internal operating tools** — costing calculator, vendor and permit tracker, recce budget tracker, homestay-alternates register.

Public pages show a *"from"* price only. Exact figures are quoted per group after the enquiry establishes headcount, dates and base city.

---

# 3. Business Context & Objectives

## 3.1 Context

| | |
|---|---|
| Stage | Pre-launch. No entity, GST, trademark or completed recce |
| Season | 2026 = pilot + build. **2027 = first commercial season** |
| Volume target | ~15 trips in Year 1 |
| Model | Asset-light — partner vehicles, homestays, ground handlers |
| Differentiation | Depth over coverage; offbeat routing; homestay-first; private vehicle; 4–8 pax cap |
| Acquisition | Organic search first, social second. No paid acquisition at launch |

## 3.2 Objectives

| # | Objective |
|---|---|
| O1 | Convert organic search into qualified enquiries from group organisers |
| O2 | Turn an enquiry into a priced, branded quote in **under 30 minutes** without a spreadsheet |
| O3 | Never issue a quote below the margin floor |
| O4 | Hold permit-required identity documents in a DPDP-compliant way from day one |
| O5 | Give the founder one place to see enquiries, quotes, bookings and trips |
| O6 | Publish nothing operationally unverified — recce-blocked products stay unpublished |

---

# 4. Success Metrics

| Metric | MVP target | Notes |
|---|---|---|
| Itinerary pages indexed | 10/10 | All published products |
| Organic sessions/month | 500 by month 6 | Long-tail route queries |
| Enquiry → quote conversion | ≥60% | Below this, enquiry quality is poor |
| Quote → booking conversion | ≥20% | Baseline; no history yet |
| Time to issue quote | <30 min | From enquiry receipt |
| Quotes below margin floor | **0** | Hard control |
| Enquiries outside price band | <25% | Tests whether from-pricing qualifies |
| Bounce rate, itinerary pages | <60% | |

**Instrument from day one.** These metrics decide whether from-pricing stays (D8) and whether Leh Circuit Short survives (PR4).

---

# 5. Scope

## 5.1 In Scope — MVP

- Public marketing site: home, 10 itinerary pages, about, pricing explainer, contact, legal pages
- Enquiry capture with group-size-first qualification
- Admin console: enquiry inbox, pricing calculator, quote builder, quote PDF, booking record
- Pricing engine — two-tier, vehicle-count aware, margin-floor validated
- Payment link generation against an issued quote
- Permit document upload with consent capture and encrypted storage
- Vendor / ground-handler / permit tracker
- Recce budget tracker
- Homestay-alternates register
- WhatsApp handoff via `wa.me`

## 5.2 Out of Scope — MVP

| Excluded | Why |
|---|---|
| Online booking / checkout | No fixed departures, no seat inventory |
| Seat-level inventory or availability calendar | Custom departures only |
| Solo traveller or seat sales | Pre-formed groups only (Decision #17) |
| Multi-currency | Domestic INR market at launch |
| Customer login / account area | No repeat-booking volume yet |
| Review or rating system | No trips completed |
| WhatsApp Business API | `wa.me` sufficient at MVP → V1.1 |
| Multi-user admin with roles | Single operator |
| Blog / CMS | Static content until content volume justifies it |
| Automated permit filing | No API exists |

## 5.3 Explicit Non-Goals

The site must **not** attempt to look like a marketplace, must **not** display discounted / struck-through pricing, and must **not** expose cost or margin data in any client-reachable response.

---

# 6. Personas & Actors

| Actor | Description | Primary need |
|---|---|---|
| **Group Organiser** ⭐ | The one person who assembles the group, negotiates, pays, and accepts terms on the group's behalf. **The buyer.** | Total cost, feasibility, trust, a clear answer fast |
| Group Traveller | The other 3–7 people. Influences, doesn't transact | Route detail, difficulty, what's included |
| Founder / Operator | Abhishek Saha. Quotes, books, runs trips | Speed, margin visibility, no spreadsheet |
| Ground Handler | Leh / Dharchula partner. **V1.1+** | Trip manifests, permit lists |
| Homestay Partner | Village host | Booking confirmation, headcount |

> **Design consequence.** Everything customer-facing addresses the **organiser**, not the traveller. Copy is *"plan your group's journey."* The enquiry form asks group size **first**. Quotes show **total group cost alongside per-person**.

---

# 7. User Journeys

## 7.1 Organiser — discovery to booking (primary)

```
Search "niti valley tour package"
  → Itinerary page (route, days, inclusions, "from ₹X", difficulty tier)
  → Pricing explainer (why we quote per group)
  → Enquiry form (group size, dates, base city, contact)
  → Auto-acknowledgement + WhatsApp option
  → Founder reviews, computes, issues quote (PDF + link)
  → Organiser confirms → payment link (20% advance)
  → Booking confirmed → T&C acceptance recorded
  → Permit documents uploaded (consent captured)
  → Balance due D-15 → reminder → paid
  → Trip
```

## 7.2 Founder — enquiry to quote

```
Enquiry notification
  → Open in admin, review group size / dates / route
  → Pricing calculator pre-fills tier + vehicle count
  → Adjust list price if value-based reasoning applies
  → Margin indicator validates (warn <15%, block <12%)
  → Generate quote PDF → send
  → Log status: sent / negotiating / won / lost (+ reason)
```

## 7.3 Edge journeys

| Journey | Handling |
|---|---|
| Group size changes after quote | Re-quote; tier may change (FR-042) |
| Group of 5 asks why it costs more than 4 | It doesn't — same Tier A rate (§9.2) |
| Group of 6 asks about second vehicle | Disclosed at quote; framed as remote-route redundancy |
| Enquiry for a recce-blocked route | Route unpublished; not reachable |
| One traveller drops out | Whole-booking rule (§13.4) |

---

# 8. Product Catalogue Model

## 8.1 Entities

| Entity | Key attributes |
|---|---|
| **Vertical** | Ladakh/Zanskar · Kumaon–Garhwal |
| **Package** | name, slug, vertical, nights, days, base city, end city, difficulty tier, status, display_price_from, hero media, SEO fields |
| **Itinerary Day** | day number, title, narrative, altitude, drive hours, overnight location, meals included |
| **Inclusion / Exclusion** | text, category, applies-to-vertical |
| **Cost Model** | per-pax components, group-fixed components, vehicle day rate |
| **Price Tier** | tier (A: 4–5, B: 6–8), list_price, computed_cost, computed_margin |
| **Media Asset** | image/video, alt text, caption, credit |

## 8.2 Requirements

| ID | Req | Pri |
|---|---|---|
| FR-001 | Support ≥10 packages across 2 verticals | M |
| FR-002 | Package status: `draft` · `recce_blocked` · `published` · `archived` | M |
| FR-003 | **Only `published` packages are publicly reachable.** `recce_blocked` returns 404 publicly | M |
| FR-004 | Each package carries a difficulty tier (Comfort / Explorer / Deep) rendered as a badge and listing filter | S |
| FR-005 | Itinerary days ordered, each with overnight location and drive-hour estimate | M |
| FR-006 | Inclusions/exclusions per package, defaulting from vertical, overridable | M |
| FR-007 | Meal inclusion differs by vertical (Ladakh excludes lunch; Kumaon all meals) — must be explicit per package | M |
| FR-008 | `display_price_from` is an **editable admin field per package**, never derived at render time | M |
| FR-009 | Packages support seasonal validity windows (operating months) | S |
| FR-010 | Media assets require alt text before publish | S |

> **FR-003 rationale.** Six recce gaps remain. Publishing a route not yet walked risks selling a trip that can't be run. The status gate makes that structurally impossible.

---

# 9. Pricing Rules

## 9.1 Vehicle rule

| ID | Req | Pri |
|---|---|---|
| FR-020 | 4–5 pax → **1 vehicle**. 6–8 pax → **2 vehicles** | M |
| FR-021 | Vehicle day rate configurable per package | M |
| FR-022 | Vehicle cost is group-fixed, divided by actual headcount | M |
| FR-023 | System must reject group sizes <4 or >8 with an explanatory message | M |

## 9.2 Two-tier pricing

| ID | Req | Pri |
|---|---|---|
| FR-024 | Two tiers per package: **A = 4–5**, **B = 6–8** | M |
| FR-025 | Each tier holds its own `list_price`, priced off the **worst-case headcount in that tier** (4 for A, 6 for B) | M |
| FR-026 | Tier B is typically ~10% above Tier A — configurable, not enforced | M |
| FR-027 | Quotes display one per-person figure plus the group total | M |

## 9.3 🔴 Value-based pricing with a margin floor

| ID | Req | Pri |
|---|---|---|
| FR-030 | `list_price` is **manually set per package per tier** and is authoritative | M |
| FR-031 | The engine computes `computed_cost` from the cost model | M |
| FR-032 | The engine derives `computed_margin` and displays it to the quoter | M |
| FR-033 | **Warn** if margin < configurable floor (default 15% stated) | M |
| FR-034 | **Hard-block** quote issuance if margin < stop-loss (default 12%) | M |
| FR-035 | Provide a cost-plus **suggestion** — *"at 20% GM this would be ₹X"* — as guidance only | M |
| FR-036 | Floors configurable per vertical | S |

> **FR-030 is the single most important requirement in this document.** The engine must never hardcode `sell = cost ÷ (1 − GM)`. ShaSha sells scarcity; cost-plus would cut the price every time operations get cheaper. Margin is a **floor to clear**, not a formula to apply.

## 9.4 Cost model components

| ID | Req | Pri |
|---|---|---|
| FR-037 | **Group-fixed ÷ pax:** vehicle (rate × days × count), trip lead (₹/day × days), oxygen (Ladakh), misc (Kumaon) | M |
| FR-038 | **Per-pax flat:** accommodation, meals, permits, trip support (Ladakh, ₹/pax/day), local trek guide (route-specific) | M |
| FR-039 | All rates editable in admin without a deploy | M |
| FR-040 | Cost model versioned — historical quotes retain the model that produced them | S |
| FR-041 | Cost sheets carry a supplier-buffer flag; engine shows both buffered and true margin | S |
| FR-042 | Changing group size on an enquiry recomputes tier, vehicle count and price | M |

## 9.5 Tax

| ID | Req | Pri |
|---|---|---|
| FR-043 | GST at a configurable rate (5% at launch) | M |
| FR-044 | Public prices displayed **GST-inclusive** *(pending PR5)* | M |
| FR-045 | Quotes show base, GST and total as separate lines | M |

## 9.6 🔴 Cost confidentiality

| ID | Req | Pri |
|---|---|---|
| FR-046 | `computed_cost`, `computed_margin` and cost components must **never** appear in a public API response, static page prop, or client bundle | M |
| FR-047 | Enforced at the query layer, not by response filtering | M |
| FR-048 | Public package endpoint returns exactly one price field: `display_price_from` | M |

---

# 10. Enquiry Management

| ID | Req | Pri |
|---|---|---|
| FR-050 | Enquiry form captures: package, **group size (first field)**, preferred dates/month, base city, lead booker name/phone/email, nationality mix, constraints (age, mobility, dietary), how-they-found-us | M |
| FR-051 | Form framed as *"tell us about your group"*, not *"request a quote"* | M |
| FR-052 | Nationality mix flagged — foreign nationals trigger PAP requirements in Zanskar | M |
| FR-053 | Auto-acknowledgement email on submit, stating response time | M |
| FR-054 | WhatsApp handoff via `wa.me` with pre-filled context | M |
| FR-055 | Enquiry status: `new` · `contacted` · `quoted` · `negotiating` · `won` · `lost` · `spam` | M |
| FR-056 | Loss reason captured on `lost` — price / dates / route / went elsewhere / no response | M |
| FR-057 | Spam protection — honeypot + rate limiting. **No CAPTCHA** (friction on a low-volume, high-value form) | M |
| FR-058 | Enquiry inbox filterable by status, package, date | M |
| FR-059 | Duplicate detection on phone/email within 30 days | C |

---

# 11. Quotation Engine

| ID | Req | Pri |
|---|---|---|
| FR-060 | Generate a quote from an enquiry, pre-filled with package, tier, group size, computed price | M |
| FR-061 | Quote is editable before issue — price, inclusions, dates, custom notes | M |
| FR-062 | Quote renders to a branded PDF | M |
| FR-063 | Quote shows: per-person price, group total, inclusions, exclusions, day-by-day summary, payment terms, cancellation policy, validity period | M |
| FR-064 | Quote validity configurable (default 14 days), shown on the document | M |
| FR-065 | Quote versioned — re-quoting creates v2, retains v1 | S |
| FR-066 | Quote issued via email with PDF attached, plus a shareable link | M |
| FR-067 | Margin check runs at issue; blocked below stop-loss (FR-034) | M |
| FR-068 | Quote records issue timestamp, sender and validity expiry | M |

---

# 12. Booking & Payment

## 12.1 Lead-booker model

| ID | Req | Pri |
|---|---|---|
| FR-070 | Exactly **one lead booker** per booking. All payments flow through them | M |
| FR-071 | Lead booker accepts T&Cs **on behalf of the whole group** — recorded with timestamp, IP and quote version | M |
| FR-072 | Booking stores traveller count; individual traveller records only where permits require them | M |

> **FR-071 is legally load-bearing.** The whole-group-cancels rule (§13.4) is only defensible if one identified person contracted for the group.

## 12.2 Payment

| ID | Req | Pri |
|---|---|---|
| FR-073 | **20% advance** at booking | M |
| FR-074 | **Balance due 15 days before departure** | M |
| FR-075 | Bookings made **inside 15 days require 100% upfront** | M |
| FR-076 | Payment links generated against an issued quote — not an open checkout | M |
| FR-077 | Payment status: `pending` · `advance_paid` · `fully_paid` · `refunded` · `partially_refunded` | M |
| FR-078 | Balance reminders at D-20, D-17, D-15 | M |
| FR-079 | Manual payment recording (bank transfer / UPI outside gateway) | M |
| FR-080 | Receipt issued per payment, GST-compliant once registered | M |

---

# 13. Cancellation, Reschedule & Refund

| ID | Req | Pri |
|---|---|---|
| FR-085 | **Advance (20%) is never refunded** when the traveller cancels | M |
| FR-086 | Cancel **15+ days** before departure → balance refunded, advance forfeited | M |
| FR-087 | Cancel **within 15 days** → no refund; **one free reschedule** offered | M |
| FR-088 | **One person cancelling cancels the entire booking** (or triggers the reschedule) | M |
| FR-089 | Where ShaSha cancels → **full refund including advance** *(pending F1)* | M |
| FR-090 | Reschedule limited to one per booking, within 12 months, subject to availability | M |
| FR-091 | Cancellation policy shown on the itinerary page, the quote, and at T&C acceptance | M |
| FR-092 | Refunds recorded with reason, amount, method and date | M |

> **FR-088 must be stated three times** — itinerary page, quote, T&C checkbox. It is the least intuitive term in the policy and the most likely to be disputed.

---

# 14. 🔴 Permit & Identity Document Handling (DPDP Act 2023)

ILP (Ladakh; Niti via Joshimath SDM), PAP (Zanskar, foreign nationals) and Pithoragarh DM permits all require **Aadhaar or passport scans**. This makes ShaSha a Data Fiduciary under the DPDP Act 2023.

| ID | Req | Pri |
|---|---|---|
| FR-095 | Explicit, itemised **consent** captured before any identity document upload — purpose, retention period, withdrawal right | M |
| FR-096 | Documents stored **encrypted at rest**, access-controlled, never in a public bucket | M |
| FR-097 | Configurable retention with automatic deletion (default: 90 days post-trip) | M |
| FR-098 | Deletion-on-request mechanism with an auditable log | M |
| FR-099 | Document access logged — who, when, why | S |
| FR-100 | Privacy notice published, naming purpose, retention, third-party sharing (ground handlers, permit offices) | M |
| FR-101 | Permit requirements per package surfaced at quote stage, not at trip start | M |
| FR-102 | Permit tracker: type, authority, lead time, status, issue/expiry dates | M |

> ⚠️ **Permit rules change frequently.** The system stores requirements as **editable data with a "last verified" date**, never as hardcoded logic. Rules must be re-verified before every season — the cost of being wrong is a group stopped at a checkpost.

---

# 15. Content & SEO

| ID | Req | Pri |
|---|---|---|
| FR-110 | Itinerary pages statically generated, server-rendered HTML — fully indexable without JS | M |
| FR-111 | Per-page SEO: title, meta description, canonical, OG tags | M |
| FR-112 | Structured data — `TouristTrip` / `Product` schema with `offers.priceSpecification` reflecting the from-price | M |
| FR-113 | **"How Our Pricing Works" page** — targets cost-intent queries without per-product prices; explains per-group quoting, vehicle model, inclusions, payment terms | M |
| FR-114 | Site-wide qualifying range on the pricing page | M |
| FR-115 | Sitemap.xml auto-generated from published packages only | M |
| FR-116 | Real trip photography only — no stock | M |
| FR-117 | Image optimisation, lazy loading, WebP/AVIF | M |
| FR-118 | Brand voice: authentic, story-led, addressed to travellers who've already done the standard Leh–Manali or Char Dham loop | M |

> **Rationale for FR-113.** Acquisition is organic-search-led, and cost queries carry the highest purchase intent in travel. With no per-product price on the page, a dedicated pricing-explainer page is the only way to satisfy that query, hold the click, and pre-qualify the visitor.

---

# 16. Admin Console

| ID | Req | Pri |
|---|---|---|
| FR-120 | Dashboard: new enquiries, quotes awaiting response, upcoming departures, balances due | M |
| FR-121 | **Pricing calculator** — package + group size → cost breakdown, suggested price, margin indicator | M |
| FR-122 | Package manager — content, pricing, status, media | M |
| FR-123 | **Vendor & ground-handler tracker** — name, type, location, contact, rates, `registered_seating_capacity`, agreement status, last verified | M |
| FR-124 | **Permit tracker** — per package and per booking (FR-102) | M |
| FR-125 | **Recce budget tracker** — planned vs actual, per trip leg | S |
| FR-126 | **Homestay-alternates register** — for single-homestay villages (Lingshed, Photoksar, Gunji): primary, alternate, capacity, contact | M |
| FR-127 | Social calendar manager | C |
| FR-128 | Single-user auth at MVP; multi-user with roles at V1.1 | M |

> **FR-126 is an operational risk control.** Lingshed, Photoksar and Gunji have effectively one homestay each. A single cancellation strands a group. The register makes the fallback explicit before departure.

---

# 17. Notifications & Communications

| ID | Trigger | Channel | Pri |
|---|---|---|---|
| FR-130 | Enquiry received | Email + WhatsApp to founder | M |
| FR-131 | Enquiry acknowledgement | Email to organiser | M |
| FR-132 | Quote issued | Email + PDF to organiser | M |
| FR-133 | Quote expiring in 3 days | Email to organiser, alert to founder | S |
| FR-134 | Advance received | Email confirmation + receipt | M |
| FR-135 | Balance due D-20 / D-17 / D-15 | Email + WhatsApp | M |
| FR-136 | Permit documents outstanding | Email + WhatsApp | M |
| FR-137 | Pre-departure brief D-7 | Email — packing, altitude, connectivity, contacts | S |
| FR-138 | All customer email from a branded domain with SPF/DKIM/DMARC | M |

---

# 18. Reporting & Analytics

| ID | Req | Pri |
|---|---|---|
| FR-140 | Enquiry funnel: received → quoted → won, by package and source | M |
| FR-141 | Loss-reason breakdown | M |
| FR-142 | Revenue and margin by package, by month, by tier | M |
| FR-143 | Average group size — the dominant profitability lever | M |
| FR-144 | Quote turnaround time | S |
| FR-145 | Enquiries below the qualifying price band — tests from-pricing (D8) | S |
| FR-146 | Privacy-respecting web analytics (Plausible/Umami preferred over GA4) | S |

---

# 19. Non-Functional Requirements

| ID | Req | Target | Pri |
|---|---|---|---|
| NFR-01 | Page load, itinerary pages | LCP < 2.0s on 4G | M |
| NFR-02 | Core Web Vitals | All green | M |
| NFR-03 | Mobile-first | ≥70% traffic assumed mobile | M |
| NFR-04 | Uptime | 99.5% | M |
| NFR-05 | Enquiry submission success | 99.9% | M |
| NFR-06 | Admin response time | <1s typical | S |
| NFR-07 | Accessibility | WCAG 2.1 AA | S |
| NFR-08 | Browser support | Last 2 versions major browsers; Android Chrome priority | M |
| NFR-09 | Data backup | Daily, 30-day retention | M |
| NFR-10 | Scale | 10k sessions/mo, 200 enquiries/mo — comfortable headroom | M |

---

# 20. Data Privacy, Security & Compliance

| ID | Req | Pri |
|---|---|---|
| NFR-20 | HTTPS everywhere, HSTS | M |
| NFR-21 | Identity documents encrypted at rest (FR-096) | M |
| NFR-22 | No cost/margin data client-reachable (FR-046) | M |
| NFR-23 | DPDP Act 2023 — consent, retention, deletion, breach notification | M |
| NFR-24 | Payment data never touches ShaSha servers — gateway-hosted only | M |
| NFR-25 | Admin behind authentication; 2FA at V1.1 | M |
| NFR-26 | Published privacy policy, terms of service, cancellation policy | M |
| NFR-27 | Audit log for bookings, payments, refunds, document access | S |
| NFR-28 | Secrets in environment configuration, never in the repository | M |

---

# 21. Integrations

| System | Purpose | Phase |
|---|---|---|
| **Razorpay** | Payment links, receipts, refunds | MVP |
| **WhatsApp** (`wa.me`) | Enquiry handoff | MVP |
| **Transactional email** | Acknowledgements, quotes, reminders | MVP |
| **Object storage** | Media + encrypted documents | MVP |
| **Web analytics** | Traffic and funnel | MVP |
| WhatsApp Business API | Automated reminders, templates | V1.1 |
| Accounting (Zoho Books) | Invoice and GST sync | V1.1 |
| Google Business Profile | Local search | V1.1 |

---

# 22. Release Plan

| Phase | Window | Contents |
|---|---|---|
| **Phase 0 — Foundations** | Oct 2026 | Repo, hosting, domain, brand system, data model, admin auth |
| **Phase 1 — Public Site** | Nov 2026 | Itinerary pages (published products only), pricing explainer, enquiry form, SEO, legal pages |
| **Phase 2 — Quote Pipeline** | Dec 2026 | Pricing engine, margin floor, quote builder, PDF, enquiry inbox |
| **Phase 3 — Booking & Ops** | Jan 2027 | Payments, T&C capture, permit/DPDP module, vendor + homestay + permit trackers |
| **Phase 4 — Hardening** | Feb 2027 | Analytics, reminders, performance, accessibility, content build-out |
| **Launch** | **Mar 2027** | Ahead of the 2027 season |
| **V1.1** | Mid 2027 | WhatsApp API, accounting sync, multi-user, ground-handler portal |

> Sequencing assumes the Ladakh sub-recce completes in 2026 and the Niti pilot runs in the Sept–Oct window. **Slippage delays the Deep-tier products, not the whole catalogue** — Comfort and Explorer products are already recce-clear.

---

# 23. Risks, Assumptions & Dependencies

## 23.1 Risks

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| R1 | 🔴 Ladakh cost basis unresolved | Prices 29–37% wrong | Reconcile before any quote; prices are config, not code |
| R2 | Recce incomplete for 6 route features | Cannot publish 3–4 products | Status gate (FR-003); phased launch |
| R3 | Permit rules change | Group stopped at checkpost | Data-driven rules + "last verified" date (FR-102) |
| R4 | Single homestay in Lingshed/Photoksar/Gunji | Group stranded | Alternates register (FR-126) |
| R5 | Pass closures (Shinkula, Umling La) | Itinerary failure | Seasonal validity (FR-009); documented alternates |
| R6 | Demand concentrated May–Oct | Cash-flow gap | Winter product definition — open item |
| R7 | Registered seating capacity <5 | Vehicle rule invalid | 🔴 Verify before launch (V1) |
| R8 | From-pricing attracts unqualified enquiries | Wasted quoting time | Qualifying range (FR-114); measure (FR-145) |
| R9 | No entity/GST at launch | Cannot invoice compliantly | Sequence legal work into Phase 0–2 |

## 23.2 Assumptions

| # | Assumption | Status |
|---|---|---|
| A1 | 2027 is the first commercial season | To confirm (S1) |
| A2 | ~15 trips in Year 1 | Modelled |
| A3 | Group sizes 4–8, pre-formed only | ✅ Confirmed |
| A4 | GST registration during Year 1 | ✅ Confirmed |
| A5 | Organic search is the primary channel | ✅ Confirmed |
| A6 | Founder is sole operator at MVP | ✅ Confirmed |

## 23.3 Dependencies

Legal entity → GST registration → compliant invoicing · Razorpay account (requires entity) · Recce completion → package publication · Vendor rate agreements → cost model accuracy · Domain and brand assets under **ShaSha Journeys**

---

# 24. Open Decisions

## 24.1 🔴 Blocking

| # | Decision |
|---|---|
| **CB1** | Ladakh cost basis — is ₹29,050 a sell price? Blocks all Ladakh pricing |
| **V1** | Registered seating capacity ≥5 passengers on partner vehicles |

## 24.2 🟠 Needed before build completes

| # | Decision |
|---|---|
| PR1 | Confirm list-price-with-margin-floor engine model (FR-030) |
| PR4 | Leh Circuit Short — hold, reposition or drop |
| PR5 | GST display — inclusive (recommended) or exclusive (market norm) |
| P1b | Grand Circuit II — Kargil leg or Singge La + Tso Marpo |
| T2 | Adopt Comfort / Explorer / Deep tier labels |
| F1 | ShaSha-cancellation carve-out on the advance |
| F2 | Reschedule terms at 15+ days |

## 24.3 🟡 Documentation debt

Manali–Zanskar–Manali cost sheet · itinerary docs for both M–Z–Leh variants and both Grand Circuits · Business Plan vs costing-doc pricing conflicts · Positioning deck corrections (single-Innova claim, Y1 revenue, Y3 reconciliation) · brand name standardisation to ShaSha Journeys · winter product definition · F6 (Vridha Badri in Niti itinerary) · F7 (HP GST threshold)

---

## Appendix A — Confirmed Business Rules

| # | Rule |
|---|---|
| 1 | Gross margin: `Sell = Cost ÷ (1 − GM)` — as a **suggestion**, not the mechanism |
| 2 | Margin bands: 20% ≤7 nights · 16% ≥9 nights — guidance |
| 3 | Vehicle: 1 vehicle ≤5 pax · 2 vehicles 6–8 pax |
| 4 | Group sizes: 4–8 only, pre-formed groups |
| 5 | Trip lead: ₹1,200/day, group-fixed |
| 6 | Oxygen: ₹2,500/trip, Ladakh only |
| 7 | Trip support: ₹300/pax/day, Ladakh only |
| 8 | Misc: ₹4,000 Adi Kailash · ₹3,000 Niti |
| 9 | Payment: 20% advance · balance D-15 · 100% inside 15 days |
| 10 | GST: 5% |
| 11 | One lead booker contracts for the group |
| 12 | One cancellation cancels the booking |

## Appendix B — Product Line

| # | Product | Nights/Days | Base | Vertical | Recce |
|---|---|---|---|---|---|
| 1 | Manali–Zanskar–Manali | 5N/6D | Manali | Ladakh | ✅ Clear |
| 2 | M–Z–Leh (via Kargil) | 7N/8D | Manali→Leh | Ladakh | ✅ Clear |
| 3 | M–Z–Leh (Singge La + Tso Marpo) | 7N/8D | Manali→Leh | Ladakh | ❌ Blocked |
| 4 | Grand Circuit I | 10N/11D | Manali | Ladakh | ⚠️ Depends on P1b |
| 5 | Grand Circuit II | 12N/13D | Manali | Ladakh | ⚠️ Depends on P1b |
| 6 | Leh Circuit — Short | 6N/7D | Leh | Ladakh | ✅ Clear |
| 7 | Leh Circuit — Long | 9N/10D | Leh | Ladakh | ❌ Blocked |
| 8 | Adi Kailash — Munsiyari | 9N/10D | Haldwani | Kumaon | ✅ Ready |
| 9 | Adi Kailash — Darma Valley | 9N/10D | Haldwani | Kumaon | ✅ Ready |
| 10 | Niti Valley | 6N/7D | Rishikesh | Garhwal | ❌ Blocked |

---

**End of Document A.** Document B (Technical Architecture) follows.
