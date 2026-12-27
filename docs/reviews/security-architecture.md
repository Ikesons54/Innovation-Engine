# Innovation Engine — Architecture, Backend, Database, Security, Legal & Privacy Review

**Roles:** Architecture · Backend · Database · Security · Legal & Privacy (HQ review)
**Date:** 27 Dec 2026
**Scope read:** `src/App.tsx` (874 lines), `src/types.ts`, `src/lib/scoring.ts`,
`src/lib/engine.ts`, `src/data/opportunities.ts`, both test files, `supabase/schema.sql`,
`index.html`, `vite.config.ts`, `vercel.json`, `package.json`, `.env.example`, `.gitignore`,
`README.md`, `PLAN.md`, `AGENTS.md`.
**Verified by running:** `npm test` — 12/12 passed (2 files) on 27 Dec 2026.
**Not checked:** live deployment/headers, any Supabase project (none connected per README/schema),
dependency vulnerability audit, browser/device QA, email inbox handling behind `info@fwxplus.com`.
**Legal note:** §6 is issue-spotting for a qualified Ghana/UAE lawyer. It is **not legal advice**.

## Verdict

**Conditional pass for v1 as a free, local-first tool. No-go for accounts, sync, payments,
WhatsApp reminders, or AI until the §7 gates for that step are met.**

The honest-scope design is the security design: no auth, no payments, no AI, no backend calls
in the code read (no `fetch`/Supabase client; runtime deps are only `react`, `react-dom`,
`lucide-react`). That removes whole classes of risk. The remaining risks are concentrated in
three places: (1) unvalidated JSON import + silent `localStorage` failure, (2) privacy wording
that slightly over-claims, and (3) a ready-but-not-connected Supabase schema whose `plan`
column is user-writable — harmless today, an entitlement hole the day Pro is gated on it.

---

## 1. Architecture assessment

**Shape.** Single-page React 19 + Vite + TypeScript (strict) + Tailwind 4. All five views
(home, audit, saved/compare, sprint, opportunities) live in `src/App.tsx` with view state —
no router. Domain logic is properly separated: `src/lib/scoring.ts` (criteria, deterministic
scoring, evidence grade), `src/lib/engine.ts` (sprint generation, thresholds, storage,
PLAN.md export, sample), `src/types.ts`, `src/data/opportunities.ts`. That separation is why
scoring is unit-testable, and it should be preserved as the app grows.

**Strengths**

- Pure, deterministic scoring (see ADR-002) with tests including an explicit determinism test
  and a thin-evidence veto test.
- No network surface for user data: persistence is one `localStorage` key
  (`fwxplus-innovation-engine-v1`); export/import is file-based; waitlist is `mailto:`.
- Sample data is labelled SAMPLE in the data, the UI, and the PLAN.md export.
- Opportunity Library separates sourced facts (name + date + URL) from labelled hypotheses.
- Small runtime dependency footprint; `package-lock.json` present; `.env*` gitignored except
  `.env.example`, which correctly warns the anon key is public only with RLS on.

**Weaknesses / watch items**

- `App.tsx` at 874 lines is the whole UI layer. Fine for v1; it will resist team work and
  per-view testing. Split by view before adding auth/sync screens, not after.
- No router means no deep links, no back-button behaviour between views, and no shareable
  URL per evaluation. Acceptable for local-first v1; decide before sync, because synced
  records will want stable URLs.
- No error boundary. A render crash (e.g. from malformed imported data, §4) blanks the app.
- "Local-first" is data-local, not offline-capable: first load needs the network, and
  `index.html` loads Google Fonts. There is no service worker. Don't market "works offline."
- Persistence writes the entire evaluations array, synchronously, on every state change
  (`useEffect` → `saveEvaluations`). Fine at v1 scale; it is also the quota/perf ceiling (§4).
- No CI configuration was found in the repo tree; `npm test` + `npm run build` are manual
  gates per `AGENTS.md`. Automate them before outside contributors or paid launch.
- No analytics/telemetry code was found. Good for privacy; the cost is zero visibility into
  errors or funnel. If added later, it is a privacy decision first (see §6), not a script tag.

## 2. Backend assessment

There is no backend, and the code does not fake one — this is correct for v1 and matches
`AGENTS.md` ("Do not fake a backend"). Consequences to plan around, not discover later:

- **No server-side truth.** Scores, verdicts, tracker counts, and (future) plan status are
  whatever the client says. Any future paid gate, team view, or FWXplus evidence review must
  recompute/verify server-side; never trust a client-submitted verdict or `plan`.
- **Waitlist is email.** `mailto:` to `info@fwxplus.com` (App.tsx pricing CTAs) asks for
  market, team size, and an optional WhatsApp number. That inbox is now a personal-data store
  with no retention, access, or deletion process defined in the repo (§6).
- **Roadmap order is right** (README: Supabase sync → Paystack/Stripe → WhatsApp reminders →
  labelled AI). Each step adds a processor and a legal duty; §7 gates them individually.

## 3. Database assessment (`supabase/schema.sql`, not connected)

**What's right:** RLS enabled on both tables; owner-only policies with both `using` and
`with check (auth.uid() = owner_id/id)`; cascade delete from `auth.users` (account deletion
actually deletes data); `updated_at` trigger; `(owner_id, updated_at desc)` index;
market/plan check constraints; header comment correctly says not yet connected.

**Issues, in severity order**

1. **`profiles.plan` is self-service.** The `"profiles: own row"` policy is `for all`, so any
   signed-in user can `update profiles set plan='team'`. The moment Pro/Team features check
   this column, paywall is bypassed. Fix before payments: split policies (select/update on
   safe columns only), move entitlement to a server-written table, or guard with a trigger.
   Payments/webhooks must be the only writer of plan.
2. **Unbounded, unvalidated `jsonb`.** `input`, `sprint_tasks`, `tracker` accept any shape/size.
   A client can store megabytes per row or shapes that crash other clients. Add size checks
   (e.g. `pg_column_size` limits) and validate shape server-side (RPC/Edge Function) or with
   check constraints; mirror the client import validator (§4).
3. **Denormalised drift.** `idea_name`/`market` duplicate fields inside `input` jsonb with
   nothing keeping them in sync. Either derive them (generated columns / trigger) or drop
   them and index the jsonb. Same for `is_sample`, which users can set arbitrarily (low risk,
   but don't let it affect billing/analytics).
4. **No sync identity or versioning.** Client ids are `Math.random()`-based (`uid()` in
   engine.ts) and the table id is a server uuid with no `client_id` column — first sync of
   existing local data has no idempotency/dedup key, and there is no `rubric_version`,
   `schema_version`, soft-delete, or conflict field. Add `client_id uuid unique per owner`,
   `rubric_version`, and decide last-write-wins vs. version vectors before writing sync code.
5. **Team plan has no data model.** Pricing promises a shared workspace/portfolio, but the
   schema is single-owner only. Workspaces/memberships/roles are a separate design + RLS
   effort; don't bolt sharing onto owner-only policies ad hoc.
6. **Not migration-safe.** `create policy` fails on re-run; `create table if not exists`
   won't evolve an existing table. Move to versioned migrations (Supabase CLI) before the
   first real project; treat this file as the seed, not the process.
7. **Hardening details:** set `search_path = ''` on `touch_updated_at()`; review default
   grants to `anon`/`authenticated` explicitly rather than relying on project defaults;
   confirm the service-role key never reaches the client (only `VITE_SUPABASE_ANON_KEY` is
   documented — keep it that way). Auth settings (email confirmation, password policy,
   rate limits, redirect URLs, MFA) live outside this file and must be gated separately.

## 4. Security & privacy risks in v1

| # | Risk | Evidence in code | Severity now |
|---|------|------------------|--------------|
| S1 | Malformed/hostile JSON import poisons the app | `importFile` (App.tsx) checks only `Array.isArray` + `e.input && e.id`; no schema, type, size, or count validation. Imported list is immediately persisted via `saveEvaluations`, so a bad file (missing `answers`/`sprintTasks`/`tracker`, non-string fields) can crash scoring/render on every reload — recovery is clearing site data, losing everything. | **High (integrity/availability of user's own data)** |
| S2 | Silent storage failure = false "Saved" | `saveEvaluations` swallows quota/blocked errors; UI still says "Saved on this device." No field length limits and unlimited evaluations make the ~5 MB-class `localStorage` ceiling reachable with long evidence notes. | **High (data loss, trust)** |
| S3 | Corrupt stored data silently wiped | `loadEvaluations` returns `[]` on parse failure; the persistence effect then overwrites the key with `[]`. No backup/quarantine of the corrupt value. | Medium |
| S4 | PII entered despite warnings | Warnings exist and are well-placed (Evidence section, tracker "Counts only", sprint day 2, AGENTS.md). But free-text fields (buyer, evidence notes — whose prompt asks "who said it") invite names/numbers, and JSON/PLAN.md exports carry everything verbatim. Warning is guidance, not enforcement; there is no detection/redaction. | Medium |
| S5 | Markdown/HTML injection via exports | `planMarkdown` interpolates raw user text. Rendered in GitHub/other markdown tools, crafted fields can inject headings, links, images, or raw HTML (renderer-dependent). In-app rendering itself is safe (below). | Low–Medium |
| S6 | No security headers / CSP | `vercel.json` has only build + SPA rewrite; no CSP, `frame-ancestors`/X-Frame-Options, Referrer-Policy, or Permissions-Policy found in repo. Clickjacking and any future XSS would have no second line of defence — and `localStorage` data is readable by any script running on the origin. | Medium |
| S7 | Third-party font requests vs. privacy wording | `index.html` loads Google Fonts (visitor IP/UA go to Google); hosting itself logs requests. FAQ says "Nothing is sent to FWXplus" — true for audit data, over-broad as written. | Low (wording/trust) |
| S8 | Weak client ids | `uid()` = `Math.random()` + timestamp: predictable, collision-prone. Fine as local list keys; never use as share tokens or server identity. | Low now, Medium at sync |
| S9 | Evidence grade is gameable | `sourceCount` counts lines matching `^https?://` — same fake URL ×3 earns full source points; interviews/commitments are self-reported; notes earn a point at ≥80 chars. Grade measures *claimed* completeness, not verified evidence. UI copy mostly handles this honestly; keep it that way. | Low (product integrity) |

**XSS specifically:** no `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `document.write`
was found; user text renders through React (escaped) and input values. User-supplied
`sourceLinks` are never rendered as `href` (only counted and exported as text). Hardcoded
opportunity/footer links use `target="_blank" rel="noreferrer"`. Direct stored-XSS risk in
v1 is therefore **low** — the realistic injection paths are S1 (crash/poisoning, not script
execution) and S5 (exported markdown rendered elsewhere). This changes the day rich text,
AI output, or shared/team views render other people's input: re-review then, with
sanitisation and CSP (S6) as prerequisites.

**`localStorage` limits to state plainly to users:** per-browser/per-device (no sync, no
backup), plaintext readable by anyone with the unlocked device/browser profile and by any
script on the origin, evictable by the browser, gone if site data is cleared. Export JSON
is the only backup — the UI says this; consider prompting export after first save.

## 5. ADR-worthy decisions

Record these as ADRs (`docs/adr/`) so future agents don't relitigate or silently reverse them.

**ADR-001 — Local-first v1, no accounts.** *Context:* validate demand before building auth/sync;
idea data is commercially sensitive. *Decision:* all evaluations in `localStorage`, file
export/import for portability, Supabase schema shipped but unconnected. *Consequences:*
zero server breach surface and a strong privacy story; no sync/backup/multi-device, data-loss
risk sits with the user (mitigate S2/S3), waitlist demand signal is email-only.
*Revisit when:* waitlist/audit-completion evidence justifies sync cost and duties (§7).

**ADR-002 — Deterministic, transparent scoring; evidence graded separately.**
*Context:* no fake AI (AGENTS.md). *Decision:* 18 guided questions → six criteria → /30,
pass ≥24, no criterion <3, evidence grade B+ required for "Build-ready"; grade/confidence
always shown beside score. *Consequences:* reproducible, arguable, testable; inputs are
self-reported so verdict quality = input honesty (S9); any rubric change silently re-scores
saved ideas unless `rubric_version` + score snapshot are stored — add both before the rubric
first changes. *Revisit when:* labelled AI research ships (source gathering only, never verdict).

**ADR-003 — Supabase with owner-only RLS as the sync plan.** *Context:* phone+laptop sync for
Ghana/UAE users, free tier. *Decision:* Postgres + RLS `auth.uid() = owner_id`, audit stored
as `jsonb` mirroring `AuditInput`, anon key public-by-design. *Consequences:* §3 fixes are
mandatory (plan column, jsonb validation, client_id, migrations); region choice becomes a
cross-border data decision (§6); team sharing needs a new model. *Revisit when:* team
workspaces or FWXplus evidence review require non-owner access.

**ADR-004 — Counts-only tracker; never store customer PII.** *Context:* sprint validation
involves interviewing buyers. *Decision:* tracker is five counters; warnings in UI, sprint
tasks, exports, and AGENTS.md. *Consequences:* drastically smaller privacy footprint; users
keep interview notes elsewhere (friction is intentional). Any future "notes/contacts" feature
reopens this ADR and the legal review. *Revisit:* only with explicit human approval.

**ADR-005 — Mailto waitlist, no fake checkout.** *Context:* Pro/Team priced (GH₵149/AED 79,
GH₵449/AED 229) but payments not wired. *Decision:* email waitlist, honest "coming with
Supabase" feature labelling. *Consequences:* inbox becomes a personal-data store needing a
process (§6); pricing/feature promises are now public claims to keep accurate.

## 6. Legal & privacy notes — Ghana + UAE (flag for lawyer, not advice)

What the product does today that touches law: publishes pricing/feature claims, collects
waitlist emails (incl. optional WhatsApp numbers) at `info@fwxplus.com`, stores user idea
data on-device, loads Google Fonts, and will (roadmap) add accounts/sync, Paystack/Stripe
subscriptions, WhatsApp reminders, and AI research. No privacy notice, terms, or cookie/
consent text was found in the repo; footer shows "© 2026 Frameworks x+ (FWXplus)" with no
legal entity name, registration, or address. Questions for counsel:

1. **Which entity sells/contracts?** Ghana vs. UAE registration, trade licence scope for
   software subscriptions, and what identity/address must appear on site, invoices, and
   terms in each market. This decision gates almost everything below.
2. **Ghana data protection.** The Data Protection Act, 2012 (Act 843) requires data
   controllers/processors to register with the Data Protection Commission (DPC registration
   guidance: https://dpc.gov.gh/about/registration/ , checked 27 Dec 2026). Ask: does the
   waitlist inbox + future accounts make FWXplus a registrable controller in Ghana, what
   privacy notice/consent wording is needed at the mailto point, and what are breach-notice
   and data-subject-request duties?
3. **UAE data protection.** Federal Decree-Law No. 45 of 2021 (PDPL) governs personal data
   of UAE data subjects, including cross-border transfer conditions (summary:
   https://www.trade.gov/market-intelligence/united-arab-emirates-allows-cross-border-data-flows-personal-data ,
   checked 27 Dec 2026). Ask: lawful basis + notice for waitlist/accounts, whether the chosen
   Supabase/Vercel/email regions and Google Fonts are compliant transfers, and whether
   DIFC/ADGM regimes apply depending on entity location. Confirm current executive-regulation
   status — do not rely on summaries.
4. **Consumer / e-commerce claims.** UAE Federal Law No. 15 of 2020 on Consumer Protection
   (official text: https://uaelegislation.gov.ae/en/legislations/1455/download , checked
   27 Dec 2026) and Ghanaian consumer/electronic-transactions rules may bear on advertised
   prices, "launch pricing," feature availability ("coming with Supabase"), Arabic-language
   requirements, invoices, refunds/cancellation, and auto-renewal once subscriptions exist.
   Ask what must change before charging, including VAT/tax treatment in both markets and
   FWXplus's own e-invoicing duties.
5. **Terms for the tool itself.** Idea/IP ownership (user's audit and PLAN.md vs. FWXplus
   licence to process for sync/review), confidentiality of submitted ideas, "not financial/
   legal/investment advice" and no-guarantee wording for verdicts, acceptable use, liability
   cap, governing law. The Opportunity Library's regulatory facts are dated 27 Dec 2026 —
   add a review/expiry process so stale compliance facts don't become misleading claims.
6. **Marketing & messaging.** Waitlist emails/WhatsApp numbers: consent scope, opt-out,
   retention/deletion, and (for roadmap WhatsApp reminders) Meta/WhatsApp Business policy
   plus Ghana/UAE anti-spam rules. Decide retention for the waitlist inbox now, while small.
7. **Payments (future).** Paystack (Ghana) / Stripe (UAE) entity/KYC requirements, who is
   merchant of record, refund/chargeback handling, and keeping card data entirely with the
   provider (no card fields in this app, ever).

Privacy-by-design already present and worth keeping: on-device storage, counts-only tracker,
PII warnings, no analytics found, export/delete per evaluation, cascade delete in schema.
Gaps: no delete-all, no waitlist retention rule, FAQ wording (S7), no notice at collection.

## 7. Gate recommendations

**Before wider public push of v1 (P0):**
- [ ] Validate imported/stored JSON against a strict schema (types, answer ranges, string/
      count/size caps); reject with a clear message; never persist unvalidated data (S1).
- [ ] Surface storage failure to the user and prompt JSON export; add field length caps (S2).
- [ ] Quarantine corrupt stored data instead of overwriting with `[]` (S3); add error boundary.
- [ ] Qualify privacy wording ("audit data stays on your device" ≠ "nothing is sent");
      self-host fonts or disclose the request (S7).
- [ ] Add security headers incl. CSP + frame protection in `vercel.json` (S6); verify live.
- [ ] Privacy notice + basic terms pages; waitlist retention/access/deletion rule (§6.2/6.6).
- [ ] Automate `npm test` + `npm run build` in CI; run a dependency audit and record result.

**Before Supabase accounts/sync (stop-and-approve per AGENTS.md):**
- [ ] Fix `profiles.plan` writability; server-side validation/size caps on jsonb (§3.1–3.2).
- [ ] `client_id`, `rubric_version`, soft-delete/conflict decision; versioned migrations (§3.4/3.6).
- [ ] Auth hardening settings, RLS tests with two users + anon, backup/restore + account
      deletion/export tested end-to-end; region chosen with §6.2–6.3 advice on file.
- [ ] Local→cloud migration that is idempotent and never deletes local data on failure.

**Before payments:** entitlement written only by verified webhooks; pricing/tax/refund/
auto-renew terms approved by counsel (§6.4/6.7); plan-gating tested against §3.1 attack.
**Before WhatsApp/AI:** consent + opt-out design; AI labelled, source-gathering only, user
data sent to any model provider disclosed with a processor agreement; re-run XSS review for
rendered AI/shared content.

## 8. What was not reviewed

Live site behaviour/headers, Supabase project settings (none connected), inbox handling,
dependency CVEs, accessibility, and visual/mobile QA. Legal sources were spot-checked
27 Dec 2026 for issue-spotting only; a lawyer must confirm current law and applicability.
