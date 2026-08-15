# ShaSha Journeys — CRITICAL: Cost Basis Discrepancy (CB1)

| | |
|---|---|
| **Ref** | CB1 |
| **Severity** | Critical — blocks Ladakh pricing & the pricing-engine cost layer |
| **Date** | 14 August 2026 |
| **Owner** | Abhishek Saha, Founder |
| **Status** | **OPEN — resolution needed before any Ladakh quote or pricing-engine load** |
| **Related** | Document A (PRD v1.1) · Document B (TAD v1.1) — both carry CB1 in their open-items registers |

---

## 1. The issue, in one line

The Ladakh/Zanskar cost sheets present a **single "Total per person" figure with no margin line**, while every other cluster splits **cost → sell**. So for the seven Ladakh/Zanskar products we do not currently know whether figures like **₹29,050 (Leh Short)** are a **cost** (margin still to add) or a **sell price** (margin already baked in). The two readings differ by ~25%, in opposite directions, on every Ladakh product.

---

## 2. Why this is critical (blast radius)

- **All 7 Ladakh/Zanskar products** are affected — not just Leh Short.
- **The pricing engine cannot be trusted for Ladakh** until resolved. The TAD stores *cost* in `cost_components` and computes *sell* from it. Feed it the wrong basis and every Ladakh quote is wrong by ~25% (see §5).
- **No Ladakh quote can safely go out** from the current rate card until the basis is confirmed.
- Everything else in the model is sound — the vehicle rule, sedan tier, cancellation terms, and the other three clusters all hold. **This is a data question, not a design flaw.** The architecture doesn't change; the Ladakh numbers do.

---

## 3. The evidence (why it's genuinely ambiguous)

Three different conventions are in play across the source docs:

| Cluster | Cost sheet convention | Basis is… |
|---|---|---|
| **Banjar (v2)** | Explicit **cost → 25% sell** split | Clear |
| **Spiti** | Calculator with **20% margin on selling price**, GST shown | Clear |
| **Kumaon** (Adi Kailash, Niti) | Explicit **cost → sell** (labelled *sell*) | Clear |
| **Ladakh / Zanskar** | Single **"Total per person"**, no margin line | **Ambiguous — this is CB1** |

And the same Ladakh figure is labelled two different ways across docs:

- The **Business Plan** table calls a ~₹29,000 figure **"Est. Cost/Person"** → suggests it's a **cost**.
- The **Positioning deck** shows **₹33k–37k as the customer price** for the 7–8D trips — and ₹33,500 / ₹37,000 are exactly the "Total" figures from the Ladakh costing sheet → suggests those totals are being used as **sell prices**.

Both can't be right. That internal contradiction *is* CB1, and it's why the flag has stood: the figure is **likely a sell price** (memory-flagged leaning), but it's **labelled and tabled as a cost**.

---

## 4. The two hypotheses, worked on Leh Short (₹29,050)

| | **Hypothesis A: ₹29,050 is COST** | **Hypothesis B: ₹29,050 is SELL** |
|---|---|---|
| Sell price (before GST) | 29,050 × 1.25 = **₹36,313** | **₹29,050** (as-is) |
| Implied true cost | ₹29,050 | 29,050 × 0.80 = **₹23,240** (at 20%-on-sell) |
| Margin per pax | ₹7,263 | ₹5,810 |
| +5% GST, sell/pax | **₹38,128** | **₹30,503** |

The customer-facing price differs by **~₹7,600/pax** depending purely on which reading is correct — on an 8-pax group, ~**₹61,000** of price (and most of the margin) hangs on this one label.

---

## 5. What breaks if we guess wrong

- **If it's actually SELL but we load it as COST** → engine adds margin on top → we **over-quote by ~25%** and the true margin is unknown (real cost hidden).
- **If it's actually COST but we quote it as the price** → we sell at **≈ zero margin** → the whole Ladakh line runs unprofitable.

Either error corrupts every Ladakh quote and the confidential cost layer for 7 products. This is why the PRD gates it: **Ladakh pricing must not go live until CB1 is closed.**

---

## 6. Full Ladakh rate-card swing (so you see the whole exposure)

Current "Total per person" figure vs. what the **sell** price becomes *if* these are costs (25% on cost, pre-GST):

| Product | Dur. | Current figure | If it's COST → sell (+25%) |
|---|---|---|---|
| Manali–Zanskar–Manali | 5N/6D | **no cost sheet** | cannot compute — sheet missing |
| Manali–Zanskar–Leh (Kargil) | 7N/8D | ₹33,500 | ₹41,875 |
| Manali–Zanskar–Leh (Singge La + Tso Marpo) | 7N/8D | ₹37,000 | ₹46,250 |
| Grand Circuit I (+Nubra–Pangong) | 10N/11D | ₹46,450 | ₹58,063 |
| Grand Circuit II (+Tso Moriri–Tso Kar) | 12N/13D | ₹54,950 | ₹68,688 |
| Leh Circuit — Short | 6N/7D | ₹29,050 | ₹36,313 |
| Leh Circuit — Long | 9N/10D | ₹43,750 | ₹54,688 |

If Hypothesis A holds, the real Ladakh rate card is **~25% higher across the board** — still premium, and the gap vs. budget competitors widens. If Hypothesis B holds, the rate card stands but the **true cost and margin are unverified** for all 7.

---

## 7. What is NOT affected (safe to proceed)

**Banjar, Spiti, and Kumaon are clear** — each already has an explicit cost→sell split. Their quotes, landing pages, and pricing-engine cost entries can proceed now. **Launch-first Banjar is fully unblocked by CB1.** CB1 quarantines Ladakh only.

---

## 8. Resolution — the one question that closes it

Fastest path is to ask the person who built the sheet:

> **When you built the Manali–Zanskar–Ladakh costing sheet, did the "Total per person" already include your margin (i.e. it's the sell price), or is it raw cost with margin still to add?**

That single answer resolves the *labelling* immediately. Then confirm the *numbers* on recce.

## 9. Resolution protocol (to lock it properly)

1. **Answer §8** → tag every Ladakh figure as cost or sell.
2. **Rebuild one Ladakh sheet (Leh Short) in the Banjar/Spiti format** — itemise vehicle (4 & 8 pax, single-vs-double SUV), stay+meals/pax/night, permit/pax, guide flat, misc flat — to derive **true cost from line items**, independent of the disputed total.
3. **Compare:** does the rebuilt cost land near ₹29,050 (→ Hypothesis A) or well below it (→ Hypothesis B)?
4. **Set `pricing_config.margin_basis`** for Ladakh to match the rest of the model (decide 25%-on-cost vs 20%-on-sell — OD-1).
5. **Propagate** the corrected basis to all 7 products; reconcile against the Business Plan table (fixes OD-3 rounding too).
6. **Lock supplier line items on the Ladakh recce** so the rebuilt sheet is ground-truth, not modelled.

---

## 10. Time sensitivity

The **Ladakh recce is the moment to capture real supplier rates** — vehicle, homestay, permit, guide. Closing CB1 *through* the recce (step 6) is the efficient path, so this should be settled **before/at the recce**, not after. The recce window is the deadline that makes CB1 urgent rather than merely open.

---

## 11. Interim rule (in force until CB1 closes)

- **Freeze all Ladakh/Zanskar quotes** from the current rate card.
- **Do not load Ladakh figures into `cost_components`** as costs yet.
- **Proceed freely** on Banjar, Spiti, and Kumaon.

---

*ShaSha Journeys — CB1 decision brief. This is a cost-basis labelling question with a ~25% price swing across seven products; it does not affect the system design, and it does not block the launch-first Banjar cluster.*
