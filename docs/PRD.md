# PRD — Innovation Engine (FWXplus) · Build 1.00

## Main goal
A founder can get an honest kill / validate / build verdict on a venture idea in one
sitting, and FWXplus gets a real product that proves its "Analyze. Structure. Execute."
method — without the founder spending money on building first.

## Users
Ghana + UAE founders, SME owners, small teams/studios. Mobile-first (Isaac builds from iPhone).

## Scope (Build 1.00, shipped)
- Landing: problem, how it works, who for, pricing (Free / Pro GH₵149·AED 79 / Team
  GH₵449·AED 229, launch pricing, waitlist by email), FAQ. No fake stats/testimonials/checkout.
- Idea Audit: 18 guided questions, six criteria, deterministic score /30, verdict with
  reasons, weakest legs, kill criteria, next actions; evidence grade + confidence separate.
- Saved evaluations: localStorage, compare, edit/delete, JSON export/import, PLAN.md
  export, print report. Sample data labelled.
- 14-day Validation Sprint: generated tasks (editable), counts-only tracker with PII
  warning, computed pass/fail thresholds.
- Opportunity Library: six sourced Ghana/UAE briefs; facts vs hypothesis separated.

## Out of scope (roadmap, not faked)
Accounts/cloud sync (Supabase schema ready), payments (Paystack/Stripe), AI research,
WhatsApp reminders, team workspace. See docs/ROADMAP.md.

## Success / kill criteria
- Success: ≥10 completed audits and ≥3 Pro waitlist joins within 30 days of a genuine
  launch push; users run sprints, not just audits.
- Kill/pivot: below those numbers, or audits without sprints (sprint is the value).

## Style record (RULES 10)
- Typography: Fraunces (display serif), Inter (UI), JetBrains Mono (scores/labels).
- Colour tokens: ink #0a0d0b, coal #10140f, panel #151a14, line #2a3226, gold #c9a227,
  gold-soft #e6c860, cream #f3ead2, sage #9db29a, clay #c96f4a (kill/danger only).
- Logo: Engine Core (Option 2, chosen by Isaac 27 Dec 2026) — gold hexagon housing,
  off-white score line rising to the FWXplus +. Vector: public/logo.svg,
  src/components/LogoMark.tsx. Works at 24px (bold strokes, no fine detail).
- Motion: fade-up hero entrance, soft gold pulse available for the mark, hover lifts;
  prefers-reduced-motion respected. No decorative parallax.
- Icons: lucide-react. Backgrounds: dark ink with faint ledger ruling + gold radial glow.
- Imagery: none stock; identity is type + mark + score bars (bespoke, swap-test safe).
- Signature experience: the live verdict panel — score, evidence grade and kill criteria
  update as you answer, and thin evidence visibly vetoes "Build-ready".
- "Powered by FWXplus" footer uses the official light SVG (RULES 13), master from
  Ikesons54/pent-tv-gcc packages/ui/assets/.

## Governance
Profile: Standard (public product, no payments/PII in v1; rises to Advanced when auth/
payments land). G5: Isaac's rebuild instruction 27 Dec 2026. Spend GH₵0/AED 0.
Product rubric (6 criteria) is separate from the HQ internal standard.
