# ShaSha Journeys — Agent Operating Instructions & Guidance

> **Project:** ShaSha Journeys (Custom Himalayan Private Group Journeys)  
> **Repository:** `shasha-journeys`  
> **Package Manager:** `pnpm` (strictly mandated, NEVER use `npm` or `yarn`)  
> **Status:** Pre-launch (Target Season: 2027)

---

## 1. Executive Context & Core Business Rules

ShaSha Journeys is an asset-light, boutique travel operator offering custom trips in **Ladakh/Zanskar** and **Kumaon–Garhwal**. Trips are sold **exclusively to pre-formed private groups of 4–8 travellers**.

### Critical Business Constraints
* **NOT an Online Booking Engine:** Trips are custom departures. There is no seat inventory or instant checkout.
* **Lead Booker Model:** Exactly one organiser contracts and pays on behalf of the group (`FR-070`, `FR-071`).
* **Group Size & Vehicle Rule:**
  * 4–5 pax → **1 vehicle** (Tier A)
  * 6–8 pax → **2 vehicles** (Tier B) (`FR-020`)
  * Group sizes <4 or >8 are rejected by policy (`FR-023`).
* **Whole-Booking Cancellation:** One person cancelling cancels or reschedules the entire group booking (`FR-088`).
* **Cost Basis (CB1 Resolved):** All Ladakh base figures (e.g. ₹29,050 for Leh Short) are **target SELL prices** (+5% GST). The admin pricing engine derives margin against true operational costs (~₹20,000) to prevent double-markup.
* **DPDP Act 2023 Compliance:** Identity documents (Aadhaar/passport) required for permits are stored **encrypted at rest** in private buckets with itemised consent (`FR-095`), 90-day auto-purge (`FR-097`), and auditable access logs (`FR-099`).

---

## 2. Elite UI/UX Design System & Architectural Rules

All interface design and frontend code in this project MUST strictly apply the **Elite UI/UX Skill Stack**:
- **[`frontend-design`](file:///C:/Users/mkpra/.gemini/config/plugins/designer-skills/skills/frontend-design/SKILL.md):** Modern layout architecture, fluid responsive grids, clean component boundaries.
- **[`taste-skill`](file:///C:/Users/mkpra/.gemini/config/plugins/designer-skills/skills/taste-skill/SKILL.md):** Premium aesthetic judgment, high legibility, spatial balance, curated typography hierarchy.
- **[`theme-factory`](file:///C:/Users/mkpra/.gemini/config/plugins/designer-skills/skills/theme-factory/SKILL.md):** HSL design tokens, warm slate/granite & terracotta palettes, high-contrast readability.
- **[`design-motion`](file:///C:/Users/mkpra/.gemini/config/plugins/designer-skills/skills/design-motion/SKILL.md):** Fluid micro-interactions, smooth hover states, state transition feedback.
- **[`frustration-checks`](file:///C:/Users/mkpra/.gemini/config/plugins/designer-skills/skills/frustration-checks/SKILL.md):** Zero-friction UX, no dead-end forms, clear error states, pre-filled WhatsApp handoffs.
- **[`impeccable`](file:///C:/Users/mkpra/.gemini/config/plugins/designer-skills/skills/impeccable/SKILL.md):** Pixel-perfect precision, tight CSS discipline, zero decorative fluff.

### Visual Identity Tokens: "Kath-Kuni Himalayan Earth & Timber"
* **Primary Accents:** Burnt Amber (`#B45309`), Deodar Green (`#1F5C4B`).
* **Surface & Canvas:** Kath-Kuni Canvas (`#FBF8F3`), Sand Card (`#F4EFEA`), Warm Linen (`#E7DFD5`).
* **Typography & Ink:** Ink Headings (`#2A2118`), Warm Body Text (`#57493B`).
* **Typography:**
  * Headings: Elegant Editorial Serif (*Playfair Display* / *Cinzel*).
  * Body & UI: Crisp Clean Sans-Serif (*Plus Jakarta Sans* / *Inter*).
  * Monospace / Metadata: *JetBrains Mono*.
* **Media & Imagery:** Real trip/route photography ONLY (`FR-116`). Zero stock images. High-contrast framing.

---

## 3. Technology Stack & Package Manager Standard

| Layer | Choice | Governance |
|---|---|---|
| **Package Manager** | `pnpm` | **ALWAYS use `pnpm`**. Commands: `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm exec prisma migrate` |
| **Framework** | Next.js 15 (App Router), TypeScript | React 19, Server Components, Server Actions |
| **Database** | PostgreSQL via Supabase | RLS enabled on all tables, Prisma ORM |
| **Styling** | Tailwind CSS | HSL CSS custom variables, custom tokens |
| **Payments** | Razorpay Payment Links API | Gateway-hosted payment links, webhook verification |
| **Email & PDF** | Resend + `@react-pdf/renderer` | Transactional email & server-rendered PDF quotes |
| **Analytics** | Plausible Analytics | Cookieless, privacy-friendly (`NFR-23`) |

---

## 4. Mandatory Architectural Guardrails

### 🔴 Cost & Margin Confidentiality (Rule #1)
1. `computed_cost`, `computed_margin`, vehicle day rates, and supplier buffers **MUST NEVER** reach the client application bundle, public API responses, or static page props (`FR-046`).
2. Public queries **MUST** read exclusively from the `packages_public` database view (`Layer 1`) via `lib/db/publicRepo.ts` (`Layer 2`).
3. ESLint rule `no-restricted-imports` (`Layer 3`) MUST block imports of `modules/pricing`, `modules/documents`, or `adminRepo` from `app/(public)/**`.
4. Run CI-blocking security test on every build to verify zero cost leakage.

### 🔴 Margin Floor Enforcement
- `list_price` is authoritative and manually set (`FR-030`).
- The quoter receives a **warning** if derived margin is `< 15%` (`FR-033`).
- Quote issuance is **hard-blocked** if derived margin is `< 12%` (`FR-034`).

### 🔴 Publication Gate
- Packages with status `recce_blocked` or `draft` return HTTP 404 on public routes (`FR-003`).

---

## 5. Agent Personas & Behavioral Guidance

When developing code or interacting with project files, adopt the following dual personas:

1. **Organiser-Facing Persona (Public Site & Quote View):**
   - Address the **Group Organiser** (the buyer assembling the 4–8 pax group).
   - Lead with group size qualification on forms (`FR-050`).
   - Display per-person price alongside clear total group price (`FR-027`).
   - Maintain authentic, story-led brand voice for experienced Himalayan travellers.

2. **Operator Persona (Admin Console & Engine):**
   - Address **Abhishek Saha (Founder/Operator)**.
   - Prioritize turnaround speed (<30 min quote generation), clear margin visibility, and operational risk alerts (stale permit rules >90 days, single homestay capacity).

---

## 6. Recommended MCP Servers & Tooling

* **Supabase MCP Server:** Recommended for live database schema inspection, RLS policy verification, and migration sanity checks.
* **Vitest / Playwright:** Unit tests for the pricing engine and E2E cost-leak verification.

---

## 7. Developer Cheat-Sheet (pnpm)

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Database migrations
pnpm exec prisma migrate dev

# Run unit & security tests
pnpm test

# Build production bundle
pnpm build
```
