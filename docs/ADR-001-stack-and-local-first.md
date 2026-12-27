# ADR-001 — Stack, local-first v1, deterministic scoring

Status: Accepted (Build 1.00, 27 Dec 2026)

## Decisions
1. Keep the repo's approved stack: React 19 + Vite + TypeScript strict + Tailwind 4.
2. v1 persistence is localStorage only. No fake backend: Supabase schema ships ready
   (`supabase/schema.sql`, RLS on) and connects when Isaac approves a project/org.
3. Scoring is deterministic and fully explained in the UI. No AI verdict, ever;
   future AI is limited to labelled source gathering.
4. Waitlist by email (info@fwxplus.com) instead of fake checkout; payments arrive
   with Paystack/Stripe in Build 1.20.
5. Single-page view state instead of a router; revisit if deep links are needed.

## Consequences
- Works today at GH₵0/AED 0, private by default, export/import for portability.
- No cross-device sync or team features until 1.10/1.40; stated honestly in product.
