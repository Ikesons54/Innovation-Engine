# Innovation Engine — Frameworks x+ (FWXplus) · Build 1.00

> **Analyze. Structure. Execute.**
> Evidence-first venture validation for Ghana + UAE founders, SME owners and small teams.
> **Kill weak ideas early. Validate before you build.**

- Website: [fwxplus.com](https://fwxplus.com)
- Contact: info@fwxplus.com
- © 2026 Frameworks x+ (FWXplus). All rights reserved.

## What this is

A real, usable product — rebuilt 27 Dec 2026 from the earlier demo (hardcoded candidates and a
simulated gatekeeper) into a working validation tool. There is **no AI verdict and no simulated
research**: you answer guided questions, attach your evidence, and a transparent deterministic
formula scores the idea. Evidence quality is graded separately and can veto a "Build-ready" verdict.

### Live functionality (v1)

1. **Idea Audit** — idea, market (Ghana/UAE/Both), sector, economic buyer, problem, current
   workaround + its cost, proposed price, evidence notes + source links, distribution channel.
   18 guided questions across six criteria (Pain Frequency, Willingness-to-Pay Evidence,
   Infrastructure Feasibility, Competitive Gap, Compliance Simplicity, Distribution Access),
   each scored 1–5 from 0–6 guided points. Total /30, verdict **Kill / Validate first /
   Build-ready** (pass bar: ≥24/30, no criterion below 3, evidence grade B or better), weakest
   legs, kill criteria, next actions, evidence grade A–D and confidence shown separately.
2. **Saved evaluations** — persisted in `localStorage` on your device. List, compare side by
   side, edit, delete, export/import JSON, export a real generated `PLAN.md`, print a report.
3. **14-day Validation Sprint** — generated from the audit (buyer, channel, price, weakest legs),
   editable tasks, and a counts-only results tracker (interviews, confirmations, price accepted,
   commitments, channel replies) with pass/fail thresholds computed from recorded results.
   The tracker warns against entering customer PII.
4. **Opportunity Library** — six Ghana/UAE briefs checked 27 Dec 2026. Verified facts carry a
   source name, date and link; everything else is labelled "FWXplus hypothesis — validate".
   No market-size or willingness-to-pay numbers are claimed, because none were verified.
5. **Pricing** — Free Audit (live), Pro GH₵149/mo / AED 79/mo and Team GH₵449/mo / AED 229/mo
   (launch pricing, waitlist by email to info@fwxplus.com — no fake checkout).

### Honest v1 scope — what is NOT here yet

- **No accounts or cloud sync.** Data lives on one device; export JSON to move it.
  `supabase/schema.sql` is ready to run when a Supabase project exists (RLS included),
  and `.env.example` documents the two public env vars. No backend is faked.
- **No payments.** Pro/Team are waitlist-only until Paystack (Ghana) / Stripe (UAE) are wired.
- **No AI research.** Scoring is deterministic and fully explained in the UI.
  AI-assisted research is roadmap, and will be labelled as such when it ships.

Note on rubrics: this product keeps its own six-criterion rubric. FWXplus HQ uses a separate
internal standard; HQ has not adopted this rubric.

## Run locally

```bash
git clone https://github.com/Ikesons54/Innovation-Engine.git
cd Innovation-Engine
npm install
npm run dev     # http://localhost:3000
npm test        # vitest — scoring, sprint thresholds, PLAN.md export
npm run build   # tsc --noEmit && vite build
```

Stack: React 19 + Vite + TypeScript (strict) + Tailwind CSS 4. No environment variables are
required for v1.

## Structure

```
src/
  App.tsx                  Landing, Audit, Saved/Compare, Sprint, Opportunities, print report
  types.ts                 Domain types
  lib/scoring.ts           Six criteria, guided questions, deterministic scoring, evidence grade
  lib/engine.ts            Sprint generation, thresholds, storage, PLAN.md export, sample data
  lib/scoring.test.ts      Unit tests
  data/opportunities.ts    Sourced opportunity briefs (facts vs hypothesis separated)
supabase/schema.sql        Ready-to-run schema for the sync roadmap (not yet connected)
```

## Logo — Engine Core
Chosen by Isaac 27 Dec 2026 (Option 2): gold hexagon housing (six sides = six criteria)
holding an off-white score line rising to the FWXplus +. Vector in `public/logo.svg`;
rationale in `docs/IDENTITY.md`; assets in `docs/ASSET-MANIFEST.json`.
HQ docs: `docs/PRD.md` (Style record), `docs/ROADMAP.md`, `docs/CHANGELOG.md`,
`docs/UI_ENGINEERING_SPECIFICATION.md`, `docs/PI-CANONICAL-RECORD.md`, `docs/DEMO.md`.

## Roadmap

1. Supabase auth + sync (schema ready) — same audit on phone and laptop.
2. Paystack (GH₵) + Stripe (AED) subscriptions for Pro/Team.
3. WhatsApp sprint reminders and evidence-review workflow with the FWXplus team.
4. Labelled AI research assistant for source gathering — never for the verdict.
5. Team portfolio board (kill / validate / build across ventures).
