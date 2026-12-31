# Changelog — Innovation Engine

## Build 1.01 — 31 Dec 2026 · Blank page fixed
- **Fixed:** in newer browsers every tab, the free audit and the labelled sample opened a blank
  page. `window.scrollTo` now returns a promise there, and React took it for a cleanup function.
- **Fixed:** the phone menu said "SavedIdeas"; it says "Saved".
- **Test added:** the five views open one after another when `scrollTo` returns a promise.
- **Not run:** the unit tests (no packages were installed in this session). The type check and
  the production build run on Vercel for the pull request.

## Build 1.00 — 27 Dec 2026 · Demo → real venture product
Rebuilt from the Sept 2026 demo (hardcoded candidates, simulated gatekeeper) into a
working FWXplus venture product under the HQ system (AGENTS.md v1.9 lifecycle/roles).

Shipped: landing + pricing/waitlist, Idea Audit (deterministic scoring, evidence grade),
saved evaluations + compare + JSON/PLAN.md export + print, 14-day sprint + tracker,
Opportunity Library (sourced), Engine Core logo (Isaac Option 2), docs pack, tests.

### Gates (real results only)
- G0 Intake: Isaac "rebuild this into real venture product for FWX" 23:17 Dubai. PASS.
- G1 Foundation: repo/branch rebuild/real-venture-mvp. PASS.
- Brand/UI-QG-02: 3 logo options shown; Isaac picked Option 2 Engine Core 23:31. PASS.
- G2–G4 Requirements: PRD + PI canonical record. PASS (evidence limits stated).
- G5 Build authorisation: Isaac rebuild + pull/merge + Vercel free approval, spend 0. PASS.
- UI-QG-06..11 QA: unit + app-flow tests (12) and production build — see reviews/.
  Visual mobile/desktop live check: recorded in HQ log entry (state exactly what ran).
- UI-QG-12/G6 Deploy: Vercel free tier; live URL + SEO check recorded in HQ log.
- G7 Ops: plan in docs/ROADMAP.md. PENDING first 30-day review.
