# ShaSha Journeys — Custom Himalayan Private Group Journeys

> **Target Launch Season:** 2027  
> **Package Manager:** `pnpm` (strictly mandated)  
> **Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Supabase (PostgreSQL), Prisma ORM, Resend, React-PDF

---

## 🏔️ Executive Overview

**ShaSha Journeys** is an asset-light, boutique travel operator offering custom, offbeat private journeys across **Ladakh & Zanskar** (Manali & Leh based) and **Kumaon–Garhwal** (Haldwani & Rishikesh based).

Trips are sold **exclusively to pre-formed private groups of 4 to 8 travellers**.

### Key Business Constraints & Governance
* **No Instant Checkout / Seat Fares:** Departures are custom per group. There is no seat-level inventory.
* **Lead Booker Model:** Exactly one organiser contracts and pays on behalf of the group (`FR-070`, `FR-071`).
* **Vehicle Count Rules:**
  * **4–5 Pax:** 1 vehicle (Tier A — Innova / Scorpio)
  * **6–8 Pax:** 2 vehicles (Tier B — added space and remote route redundancy)
  * Group sizes `<4` or `>8` are rejected by policy (`FR-023`).
* **Whole-Booking Cancellation Rule:** One person cancelling cancels or reschedules the entire group booking (`FR-088`).
* **Cost Basis (CB1 Resolved):** All base figures are target **SELL prices** (+5% GST). The operator pricing engine derives gross margins against true operational costs (~₹20,000) to prevent double-markup.
* **DPDP Act 2023 Compliance:** Identity documents (Aadhaar/passport) required for permits are stored **encrypted at rest** in private storage buckets with itemised consent (`FR-095`), 90-day auto-purge (`FR-097`), and auditable access logs (`FR-099`).

---

## 🎨 Visual Identity: "Warm Himalayan Earth & Granite"

The visual interface follows the **Elite UI/UX System**:
* **Primary Accents:** Warm Terracotta (`#d35422`), Ochre Gold (`#e59c19`).
* **Surface Backgrounds:** Granite Slate (`#171f2a`), Deep Obsidian (`#0c1017`), Light Warm Sand (`#f9f7f2`).
* **Typography:**
  * **Headings:** Playfair Display (Elegant Editorial Serif).
  * **Body & Controls:** Inter (Crisp Sans-Serif).
  * **Metadata & Rates:** JetBrains Mono (Technical Monospace).

---

## 🔒 3-Layer Cost Confidentiality Architecture

To guarantee that internal operator costs, margins, vehicle day rates, and supplier buffers **never leak** to client application bundles or public API responses (`FR-046` / `FR-047`):

1. **Layer 1 (Database View):** Public queries read strictly from the `packages_public` view (zero cost/margin columns).
2. **Layer 2 (Segregated Repositories):** `src/lib/db/publicRepo.ts` queries `packages_public` exclusively.
3. **Layer 3 (ESLint Build Guard):** ESLint rule `no-restricted-imports` blocks imports of `adminRepo` or `modules/pricing` inside `src/app/(public)/**`.
4. **CI Security Test:** `pnpm test` runs automated cost-leak audits on every build.

---

## 📁 Repository Structure

```
shasha-journeys/
├── AGENTS.md                  # Multi-agent system guidelines
├── GEMINI.md                  # Project operating rules & instructions
├── ShaSha-Journeys-PRD-Document-A.md # Product Requirements Document
├── ShaSha-Journeys-TAD-Document-B.md # Technical Architecture Document
├── src/
│   ├── app/
│   │   ├── (public)/          # SSG / ISR Public marketing routes
│   │   │   ├── page.tsx       # Brand Discovery Homepage
│   │   │   ├── journeys/      # Route Catalogue & Detail pages ([slug])
│   │   │   ├── pricing/       # "How Pricing Works" explainer
│   │   │   ├── enquire/       # Group-size first enquiry form
│   │   │   └── about/         # Brand philosophy & founder story
│   │   ├── (admin)/           # Auth-gated operator console
│   │   │   ├── admin/         # Quoting calculator & margin controls
│   │   │   └── login/         # Operator sign in
│   │   ├── globals.css        # HSL Design System tokens
│   │   └── layout.tsx         # Root layout & font loaders
│   ├── components/            # Public & admin UI components
│   ├── lib/
│   │   └── db/
│   │       ├── publicRepo.ts  # Cost-blind public repository
│   │       └── adminRepo.ts   # Operator repository
│   └── modules/
│       └── pricing/           # Pure pricing engine & margin evaluator
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** >= 18.x
* **pnpm** >= 9.x (Strictly mandated. Do **NOT** use `npm` or `yarn`)

### Installation & Local Setup

```bash
# Clone the repository
git clone https://github.com/manish-1614/shasha-journeys.git
cd shasha-journeys

# Install dependencies using pnpm
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🧪 Testing & Verification

```bash
# Run unit & security tests (Vitest)
pnpm test

# Run ESLint & TypeScript type checking
pnpm run build
```

---

## 📜 License

Copyright © 2026–2027 **ShaSha Journeys**. Proprietary & Confidential. All rights reserved.
