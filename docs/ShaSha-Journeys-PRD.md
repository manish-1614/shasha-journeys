# ShaSha Journeys — Product Requirements Document
## Document A · Web Application & Internal Operating Tools

| | |
|---|---|
| **Version** | 1.1 (Draft) |
| **Date** | 14 August 2026 |
| **Owner** | Abhishek Saha, Founder |
| **Status** | For review |
| **Companion** | Document B — Technical Architecture (delivered) · Document C — Design System & UX (next) |

> **Revision note (1.0 → 1.1).** Product line expanded from two geographies / ten products to **four regional clusters / thirteen products** (adds the Banjar Valley and Spiti Valley clusters). Group-size model widened from 4–8 to **2–8 pax** to carry the new sedan tier. Adds owned-homestay margin treatment and explicit GST-on-quote handling. Document B is now delivered and referenced throughout.

> **Pricing note.** Every price here is illustrative. The Ladakh cost basis is under reconciliation (**CB1** — the ₹29,050 Leh-Short figure reads as a sell price, not a cost, and affects all seven Ladakh/Zanskar products). **This does not block the specification** — prices enter the system as configuration data, never hardcoded. The pricing *rules* below are confirmed and stable.

---

# 1. Document Control

| Section | Covers |
|---|---|
| 2–5 | Why we're building, what success looks like, what's in and out |
| 6–7 | Who uses it and how |
| 8–13 | Core functional domains — catalogue, pricing, enquiry, quote, booking, cancellation |
| 14–18 | Compliance, content, admin, comms, reporting |
| 19–21 | Non-functional, security, integrations |
| 22–24 | Internal tools, phasing, risk & open decisions |

**Requirement IDs:** `FR-` functional, `NFR-` non-functional.
**Priority (MoSCoW):** M (Must) · S (Should) · C (Could) · W (Won't, this release).

---

# 2. Executive Summary

ShaSha Journeys is a pre-launch, small-group Himalayan travel operator running fully custom trips across **four regional clusters** — Banjar Valley (home turf, Aut-based), Spiti Valley (Chandigarh-based), Ladakh & Zanskar (Manali/Leh-based), and the Kumaon–Garhwal border (Haldwani/Rishikesh-based). Thirteen products, 4N/5D to 12N/13D, sold to **pre-formed private groups of 2–8**.

The product is **not an online booking engine.** Trips are custom, departures are not fixed, and there is no seat inventory to sell. What the business needs is:

1. A **discovery and trust surface** — SEO-led itinerary pages that win long-tail search and convert an organiser into an enquiry.
2. An **enquiry-to-quote pipeline** — capture group details, compute a price from a governed cost model, issue a branded quote, collect an advance via a payment link.
3. **Internal operating tools** — a group-size-aware costing calculator, a vendor & permit tracker, a recce budget tracker, and a homestay-alternates register.

The defensible asset is the combination of small caps, full customization, homestay-first stays (including an **owned Jibhi property**), and route access competitors don't run together. The web application must protect that model — above all, it must **never expose the internal cost basis**.

---

# 3. Goals & Non-Goals

## 3.1 Product Goals
- **G1 — Convert search into enquiry.** Rank for long-tail intent ("Zanskar homestay trip", "Spiti offbeat winter", "Adi Kailash small group") and turn readers into qualified enquiries.
- **G2 — Quote fast and consistently.** Produce an accurate, on-brand quote from a single governed pricing model — no ad-hoc spreadsheets per enquiry.
- **G3 — Protect the model.** Cost basis, margins, and vendor rates never leave the building.
- **G4 — Run the business on it.** Centralize enquiries, quotes, vendors, permits, and recce/launch tracking so the founder isn't operating from loose files.
- **G5 — Launch lean.** Ship the Banjar/Jibhi cluster first (owned ground, no permit, no recce dependency) while other clusters are still being scouted.

## 3.2 Non-Goals (this release)
- Real-time seat inventory or fixed-departure booking.
- Online payment of the full trip cost (advance only, via payment link).
- A customer login/account area.
- Multi-currency or international-card acceptance (Phase 2 with inbound accreditation).
- A public-facing mobile app.

---

# 4. Success Metrics

| Metric | Target (first 2 seasons) | Notes |
|---|---|---|
| Organic enquiry conversion (visit → enquiry) | ≥ 2.5% on itinerary pages | Plausible + form events |
| Enquiry → quote turnaround | < 4 working hours | From governed pricing model |
| Quote → advance conversion | ≥ 20% | Razorpay Payment Link paid |
| Cost-leak incidents | **0** | CI-blocking test must stay green |
| Itinerary pages indexed & ranking top-20 | ≥ 60% of published pages | Per long-tail target set |
| Year-1 revenue tracked in-tool | ₹19–30L visible in reporting | Against the Year 1–3 plan |

---

# 5. Scope

## 5.1 In Scope
Public discovery site · enquiry capture · governed pricing model · quote generation · advance-payment link · admin console (enquiries, quotes, catalogue, pricing config) · vendor/permit/recce/homestay internal trackers · DPDP-compliant handling of any PII and permit documents · analytics.

## 5.2 Out of Scope
Booking engine, seat inventory, customer accounts, full-payment checkout, loyalty, review platform, international payments, native apps.

## 5.3 Product Line Under Management (13 products, 4 clusters)

| Cluster (base) | Product | Duration | Pax model | Status |
|---|---|---|---|---|
| **Banjar (Aut)** | Banjar Valley Circuit (Jibhi–Shangarh–Tirthan) | 4N/5D | Sedan 2–3 · Innova 4–6 · 2× 7–8 | v2, **launch first** |
| **Spiti (Chandigarh)** | Spiti Offbeat Loop — Summer | 8N/9D | 2–8 (Dzire/Innova) | Complete + calculator |
| **Spiti (Chandigarh)** | Spiti Snow Leopard — Winter | 8N/9D | 2–8 (Scorpio-N) | Complete + calculator |
| **Ladakh/Zanskar (Manali)** | Manali–Zanskar–Manali | 5N/6D | 4–8 | Itinerary only — **no cost sheet** |
| **Ladakh/Zanskar (Manali→Leh)** | Manali–Zanskar–Leh (via Kargil) | 7N/8D | 4–8 | Costed — **no day-by-day** |
| **Ladakh/Zanskar (Manali→Leh)** | Manali–Zanskar–Leh (via Singge La + Tso Marpo) | 7N/8D | 4–8 | Costed — **no day-by-day** |
| **Ladakh/Zanskar (Manali)** | Grand Circuit I (+Nubra–Pangong) | 10N/11D | 4–8 | Costed — itinerary pending |
| **Ladakh/Zanskar (Manali)** | Grand Circuit II (+Tso Moriri–Tso Kar) | 12N/13D | 4–8 | Costed — itinerary pending |
| **Ladakh/Zanskar (Leh)** | Leh Circuit — Short | 6N/7D | 4–8 | Complete |
| **Ladakh/Zanskar (Leh)** | Leh Circuit — Long | 9N/10D | 4–8 | Complete |
| **Kumaon (Haldwani)** | Adi Kailash & Om Parvat — Munsiyari | 9N/10D | 4–8 | Complete |
| **Kumaon (Haldwani)** | Adi Kailash & Om Parvat — Darma Valley | 9N/10D | 4–8 | Complete |
| **Kumaon (Rishikesh)** | Niti Valley | 6N/7D | 4–8 | Complete |

*Ladakh figures are **cost** basis; Kumaon/Himachal are **sell** basis — see CB1.*

---

# 6. Personas

| Persona | Who | Primary need | Surface |
|---|---|---|---|
| **The Organiser** | One person planning for a group of 2–8; has done the standard loop, wants offbeat | Trust the operator, get a clear price fast | Public site → enquiry |
| **The Group Member** | Others in the party evaluating the shared link | Understand the trip, inclusions, pacing | Itinerary page |
| **The Founder (Abhishek)** | Runs sales, pricing, ops | Quote fast, track everything, never leak cost | Admin + tools |
| **The Ground Handler / Vendor** | Leh, Dharchula/Pithoragarh, drivers, homestay hosts | Be reachable and tracked; confirm rates/permits | Internal tracker (no login in v1) |

---

# 7. Key User Journeys

1. **Discover → Enquire.** Organic search → itinerary page → "Plan this trip" → enquiry form (route, dates, group size, vehicle preference) → WhatsApp handoff + email confirmation.
2. **Enquire → Quote.** Founder opens enquiry in admin → selects product + group size → pricing model returns a per-person and per-group quote (sell only) → branded quote generated → sent.
3. **Quote → Advance.** Organiser accepts → Razorpay Payment Link for 40% advance → payment recorded against the quote → status moves to *Confirmed (advance paid)*.
4. **Operate.** Founder tracks vendors, permits, recce spend, and homestay alternates against the confirmed trip.

---

# 8. Catalogue

| ID | Requirement | Priority |
|---|---|---|
| FR-CAT-01 | Model each product as a **Journey** with: cluster, base city, duration (N/D), route summary, day-by-day, highlights, inclusions, exclusions, permit type, best window, hero media, gallery, SEO fields. | M |
| FR-CAT-02 | Support **variants** on one Journey (e.g. Adi Kailash Munsiyari vs Darma; Spiti Summer vs Winter) sharing shell content but differing on route, price, and season. | M |
| FR-CAT-03 | Each Journey has a **publish state** (draft / published / archived); only published Journeys render publicly. | M |
| FR-CAT-04 | Content is editable in the admin without a code deploy; publishing triggers on-demand revalidation of that page. | M |
| FR-CAT-05 | Journey slugs are stable and human-readable (`/journeys/[slug]`); changing a slug creates a redirect. | S |

---

# 9. Pricing (governed model)

> The pricing model is the commercial core. It must be a **single source of truth**, deterministic, auditable, and cost-blind on output.

| ID | Requirement | Priority |
|---|---|---|
| FR-PRC-01 | Compute price from structured cost inputs: **vehicle** (by tier), **stay+meals/pax/night**, **permit/pax**, **guide/trip captain (flat, per group)**, **misc (flat, per group)**, **activities/pax**. | M |
| FR-PRC-02 | Apply the **vehicle tiering rule**: Sedan 2–3 · single SUV 4–6 · 2× SUV 7–8. Above SUV capacity a second vehicle is added — **cost/head does not improve linearly 4→8**. | M |
| FR-PRC-03 | Support the **sedan tier** (2–3 pax) as a first-class option where the product allows it (Banjar, Spiti). | M |
| FR-PRC-04 | Support **owned-homestay economics**: for ShaSha-owned beds (Jibhi), bill the guest the market rate but record true cost at the marginal rate, so *displayed* margin and *true* margin are both computable. Only apply where ShaSha owns the bed. | M |
| FR-PRC-05 | Apply a **configurable margin** per product (default: 25% on cost, or 20% on selling price where the product uses that convention). Margin basis is explicit, never implied. | M |
| FR-PRC-06 | Add **GST at the configured rate (5%)** as a separate, visible line on any customer-facing quote. Internal figures are pre-GST. | M |
| FR-PRC-07 | Output a **per-person and per-group** price for the selected group size, plus a small tier table (e.g. 2/4/6/8) so the organiser sees how price moves with group size. | S |
| FR-PRC-08 | The pricing computation is a **pure deterministic function**: same inputs → same output, no hidden state, fully unit-testable. *(Realised in Document B.)* | M |
| FR-PRC-09 | **Cost basis, margin, vendor rates, and marginal-cost assumptions must never appear in any public or organiser-facing output** — see NFR-SEC-01. | M |
| FR-PRC-10 | Prices and cost inputs are **configuration data**, editable by the founder; a price change revalidates affected pages. No price is hardcoded. | M |

---

# 10. Enquiry Capture

| ID | Requirement | Priority |
|---|---|---|
| FR-ENQ-01 | Enquiry form per Journey: name, contact (phone/email), preferred dates/window, group size, vehicle preference, message. | M |
| FR-ENQ-02 | **WhatsApp Business handoff** — a `wa.me` deep link pre-filled with the Journey name so the organiser can continue in chat. | M |
| FR-ENQ-03 | Send an **auto-acknowledgement** (email) and create an enquiry record in admin with source Journey + UTM captured. | M |
| FR-ENQ-04 | Spam/abuse protection on the form (honeypot + rate limit); no third-party tracker that breaks DPDP consent. | M |
| FR-ENQ-05 | Enquiry PII is stored under the DPDP handling rules in §14. | M |

---

# 11. Quote

| ID | Requirement | Priority |
|---|---|---|
| FR-QOT-01 | From an enquiry, the founder generates a **quote** by selecting product/variant + group size; the pricing model fills the numbers. | M |
| FR-QOT-02 | Quote shows: per-person sell, group total, inclusions/exclusions, GST line, validity date, and booking/cancellation terms. **No cost basis.** | M |
| FR-QOT-03 | Quote is renderable as a **branded, shareable document** (web link and/or PDF) in the Spiti-brochure style. | S |
| FR-QOT-04 | Quote has a status lifecycle: *Draft → Sent → Accepted → Advance Paid → Confirmed / Lapsed*. | M |
| FR-QOT-05 | Quotes are immutable once sent; edits create a new version with an audit trail. | S |

---

# 12. Booking & Payment

| ID | Requirement | Priority |
|---|---|---|
| FR-PAY-01 | Collect a **40% advance** via **Razorpay Payment Link** tied to a quote; balance handled offline per terms. | M |
| FR-PAY-02 | Record payment status against the quote/booking (webhook-driven); on success, move status to *Confirmed (advance paid)*. | M |
| FR-PAY-03 | No card/PII data is stored by the app — Razorpay is the processor of record. | M |
| FR-PAY-04 | Support a manual "mark as paid" for offline/bank-transfer advances, with a note field. | S |

---

# 13. Cancellation & Terms

| ID | Requirement | Priority |
|---|---|---|
| FR-CXL-01 | Encode the standard terms: **40% advance to confirm; balance 15 days before departure; 30+ days 90% refund · 15–30 days 50% · under 15 days non-refundable** (configurable per product). | M |
| FR-CXL-02 | Surface these terms on every quote and itinerary page; the trip-captain's safety-call override is stated in the disclaimer. | M |

---

# 14. Compliance — Permits, Documents & DPDP

| ID | Requirement | Priority |
|---|---|---|
| FR-DOC-01 | Track the **permit type per product** (ILP Ladakh; ILP Niti via Joshimath SDM; PAP Zanskar for foreign nationals; Pithoragarh DM for Adi Kailash/Om Parvat; foreigner ILP for Spiti/Lepcha La) as catalogue metadata. | M |
| FR-DOC-02 | Where traveller ID documents are collected for permits, store them in **encrypted private storage**, access-controlled, with a defined retention window and deletion path. | M |
| FR-DOC-03 | **DPDP Act 2023 compliance**: explicit consent capture at collection, stated purpose, data-subject access/erasure request handling, and a privacy notice. | M |
| FR-DOC-04 | The app must not display permit rules as settled fact without a freshness flag — permit metadata carries a "last verified" date. | S |

---

# 15. Content & SEO

| ID | Requirement | Priority |
|---|---|---|
| FR-CNT-01 | Itinerary pages are **statically generated / ISR** for speed and crawlability; publishing revalidates via `revalidatePath('/journeys/[slug]')`. | M |
| FR-CNT-02 | Per-Journey SEO fields (title, meta, OG image, structured data for Trip/Product) editable in admin. | M |
| FR-CNT-03 | Real trip photography only — no stock; image pipeline optimises and serves via CDN. | M |
| FR-CNT-04 | Brand voice per the social calendar: authentic, story-led, "come where the convoys don't." | M |
| FR-CNT-05 | Blog/guide surface for long-tail content (pass driving guides, hike guides) linking to Journeys. | C |

---

# 16. Admin Console

| ID | Requirement | Priority |
|---|---|---|
| FR-ADM-01 | Auth-gated admin for the founder: manage Journeys, pricing config, enquiries, quotes, bookings. | M |
| FR-ADM-02 | Enquiry inbox with status, source, and quick-quote action. | M |
| FR-ADM-03 | Full access to cost basis and margin **inside admin only**, never leaked to public repositories or responses. | M |
| FR-ADM-04 | Audit log for pricing-config and quote changes. | S |

---

# 17. Communications

| ID | Requirement | Priority |
|---|---|---|
| FR-COM-01 | Transactional email (enquiry ack, quote sent, payment receipt) via a provider (e.g. Resend). | M |
| FR-COM-02 | WhatsApp remains the primary human channel (via `wa.me`); no automated WhatsApp API required in v1. | M |

---

# 18. Reporting

| ID | Requirement | Priority |
|---|---|---|
| FR-RPT-01 | Dashboard: enquiries, quotes sent, advances paid, revenue booked — trackable against the **Year 1–3 targets (₹19–30L / ₹48–72L / ₹96L–1.5Cr)**. | S |
| FR-RPT-02 | Per-cluster and per-product conversion view. | C |

---

# 19. Non-Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-PERF-01 | Itinerary pages achieve strong Core Web Vitals (LCP < 2.5s on 4G); static/ISR by default. | M |
| NFR-SEC-01 | **Cost confidentiality is a hard requirement.** No API response, page, quote, or client bundle exposes cost basis, margin, or vendor rates. Enforced at the data layer (cost-blind public view + RLS) and by a **CI-blocking cost-leak test**. *(Realised in Document B.)* | M |
| NFR-SEC-02 | All PII encrypted at rest; documents in private buckets; least-privilege access. | M |
| NFR-A11Y-01 | WCAG 2.1 AA for public pages. | S |
| NFR-AVAIL-01 | Static public site tolerant of backend downtime; enquiry form degrades gracefully to WhatsApp. | S |
| NFR-OBS-01 | Error monitoring and privacy-respecting analytics (e.g. Plausible). | S |

---

# 20. Security & Privacy Summary
Cost-blind by construction (not by filtering); RLS on every table; encrypted document storage; DPDP consent + erasure; Razorpay as processor of record; audit logging on pricing and quotes. Detail in Document B, §§21–25.

---

# 21. Integrations
Razorpay (Payment Links) · Email provider (Resend) · WhatsApp via `wa.me` · Analytics (Plausible) · Object storage/CDN for media. No integration may receive cost-basis data.

---

# 22. Internal Operating Tools

| ID | Requirement | Priority |
|---|---|---|
| FR-TLS-01 | **Unified costing calculator** — group-size aware (2–8), sedan + SUV tiering, owned-homestay margin, GST toggle, cost-vs-sell split. Generalises the existing Spiti calculator to all four clusters and shares the same engine as the live pricing model. | M |
| FR-TLS-02 | **Vendor & permit tracker** — ground handlers (Leh, Dharchula/Pithoragarh), driver-owners, homestay hosts; permit type, cost, and last-verified date per product. Includes `vendors.registered_seating_capacity` (**V1** open item). | M |
| FR-TLS-03 | **Recce budget tracker** — the three recce trips (Ladakh/Zanskar, Adi Kailash/Om Parvat, Niti) against the ~₹4.2–6.3L all-in plan. | S |
| FR-TLS-04 | **Homestay-alternates register** — 2–3 backups for single-homestay villages (Lingshed, Photoksar, Gunji, Shangarh, Mud). | M |
| FR-TLS-05 | **Social-calendar manager** — the 14-post pre-launch calendar, pillar/CTA mapped. | C |

---

# 23. Release Plan

| Phase | Scope | Gate |
|---|---|---|
| **Phase 0 — Foundations** | Entity/GST/trademark start; pricing config schema; cost-confidentiality test in CI | Legal started; CI cost-leak test green |
| **Phase 1 — Banjar go-live** | Public site + Banjar Valley Journey + enquiry + quote + advance link + core admin | Banjar bookable-by-enquiry; **launch-first** cluster |
| **Phase 2 — Spiti + complete Ladakh/Kumaon** | Add Spiti (summer/winter), Leh circuits, Adi Kailash, Niti; internal trackers | CB1 resolved before Ladakh pricing goes live |
| **Phase 3 — Depth** | Grand Circuits (on itinerary delivery), blog/guides, reporting, DPDP hardening | Content complete; reporting against targets |
| **Phase 4 (later)** | Inbound/international, richer quote PDF, automation | Post Year-1 accreditation |

---

# 24. Risks & Open Decisions

| Ref | Item | Status |
|---|---|---|
| **CB1** | Ladakh cost basis (₹29,050 reads as sell, not cost) — affects all 7 Ladakh/Zanskar products; **must resolve before Ladakh pricing goes live** | **Blocking (Ladakh only)** |
| **V1** | Partner-vehicle `registered_seating_capacity` — now a schema field, not just an ops question | **Blocking (vendor onboarding)** |
| OD-1 | Margin basis per product (25%-on-cost vs 20%-on-sell) must be set per Journey before quotes issue | Open |
| OD-2 | Banjar owned-homestay marginal cost (~₹700/pp/night) is an assumption driving true margin — verify | Open |
| OD-3 | Business Plan summary vs per-itinerary costing disagree on 4 of 6 shared Ladakh circuits (rounding) | Open |
| OD-4 | Grand Circuit I & II itineraries pending founder input — check project for updated files | Open |
| R-1 | Pass/road closures (Shinkula, Singge La, Umling La, Kunzum, Jalori) — buffer days + flexible reschedule | Mitigated in ops |
| R-2 | Single-homestay-village capacity — alternates register (FR-TLS-04) | Mitigated |
| R-3 | Permit-rule change — freshness flag (FR-DOC-04) + re-verify before quoting | Mitigated |

---

*ShaSha Journeys — internal planning document. Prices illustrative and modelled, not supplier-locked. This PRD specifies the system; commercial figures enter as configuration and are governed by the pricing model, never hardcoded.*
