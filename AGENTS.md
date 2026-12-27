# AGENTS.md — Innovation Engine (FWXplus)

Operational rules for anyone (human or agent) working in this repo. This file describes
reality as of the 27 Dec 2026 rebuild; keep it true.

## Product truth

- Innovation Engine is a live FWXplus venture product: evidence-first venture validation
  for Ghana + UAE. It is **not a demo**. No hardcoded candidates, no simulated gatekeeper,
  no fake AI, no invented stats/testimonials/logos, ever.
- Scoring is deterministic (`src/lib/scoring.ts`): 18 guided questions, six criteria,
  total /30, pass bar ≥24 with no criterion below 3 and evidence grade B or better.
  Evidence grade + confidence are always shown separately from the score.
- This product keeps its own six-criterion rubric. FWXplus HQ uses a separate internal
  standard — never claim HQ adopted this rubric.
- Sample data must be labelled SAMPLE wherever it appears.
- Opportunity Library: verified facts need source name + date + URL; everything else is
  labelled "FWXplus hypothesis — validate". No unverified market numbers.
- Contact is info@fwxplus.com. Clone URL is https://github.com/Ikesons54/Innovation-Engine.git.

## Engineering rules

- React 19 + Vite + TypeScript strict + Tailwind 4. Keep the structure in README.
- `npm test` and `npm run build` must pass before any push. Scoring changes need tests.
- v1 is local-first (`localStorage`). Do not fake a backend. Supabase work starts from
  `supabase/schema.sql` with Row Level Security on; never commit real keys.
- Never store customer PII in the app. The sprint tracker is counts only — keep the warning.
- Mobile-first QA: Isaac builds from iPhone. Check phone and desktop viewports before
  calling anything shipped, and state what was not checked.

## Governance

- Isaac's standing approval (27 Dec 2026) covers build, pull and merge for this repo,
  Vercel/Supabase free tiers, spend GH₵0 / AED 0. Anything that spends money, contacts
  people, or makes public claims beyond the product itself needs Isaac's explicit yes.
- FWXplus HQ (`Ikesons54/fwxplus-hq`) is different: branch + PR only, never push/merge
  there, no client intake or client contact details.
- High-risk changes (auth, payments, PII handling, schema migrations on a live database)
  stop and get human approval first.
