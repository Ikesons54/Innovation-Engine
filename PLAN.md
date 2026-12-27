# PLAN.md — Innovation Engine venture brief

This is the product's own brief, scored with its own rubric. Per-idea PLAN.md files are
generated inside the app from real user input (Saved Ideas → PLAN.md).

## 1. One-line summary
Evidence-first venture validation for Ghana + UAE founders: score an idea on six criteria,
grade the evidence separately, and run a 14-day sprint before building.

## 2. Problem & evidence
Founders build before validating willingness-to-pay, then discover the truth expensively.
FWXplus sees this pattern across Ghana/UAE client and venture work (internal observation,
not a market statistic — no external number is claimed here).

## 3. Buyer & pricing
- Economic buyer: founder / SME owner / small-team lead deciding what to build next.
- Free Audit: GH₵0 / AED 0 (live). Pro: GH₵149/mo / AED 79/mo. Team: GH₵449/mo / AED 229/mo.
  Launch pricing; Pro/Team waitlist-only until payments ship.

## 4. What shipped in v1 (27 Dec 2026)
- Idea Audit with transparent deterministic scoring and evidence grading.
- Saved evaluations (localStorage), compare, JSON export/import, PLAN.md export, print report.
- 14-day validation sprint generator + counts-only tracker with computed pass/fail.
- Opportunity Library: six sourced Ghana/UAE briefs, facts separated from hypotheses.
- Landing with pricing, FAQ, FWXplus footer. No fake stats, testimonials, or checkout.

## 5. Honest gaps / next build order
1. Supabase auth + sync (schema ready in `supabase/schema.sql`; no project connected yet).
2. Paystack (Ghana) + Stripe (UAE) for Pro/Team.
3. WhatsApp sprint reminders; FWXplus evidence-review workflow.
4. Labelled AI research assistant (source gathering only, never the verdict).

## 6. Kill / pivot criteria for this venture
- Kill or pivot if, after a genuine launch push, fewer than 10 founders complete an audit
  and fewer than 3 join the Pro waitlist within 30 days.
- Pivot if users complete audits but nobody runs the sprint — the sprint is the value.

DECISION: VALIDATE_WITH_REAL_USERS
CONFIDENCE: MEDIUM
EVIDENCE STATUS: PRODUCT LIVE; DEMAND TO BE PROVEN
HUMAN APPROVAL: REQUIRED before spend, paid launch, or public claims.
