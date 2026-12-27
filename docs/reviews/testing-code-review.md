# Testing + Code Review — Innovation Engine rebuild

- **Role:** Testing + Code Review (independent of Frontend)
- **Date:** 27 Dec 2026 (reviewed the tree as it stood ~19:33 UTC; logo/brand files landed
  concurrently at 19:32 UTC and were re-read before finalising — findings below match the
  post-logo tree, and test/build were re-run after that change)
- **Scope read:** `src/App.tsx` (876 lines), `src/lib/scoring.ts`, `src/lib/engine.ts`,
  `src/data/opportunities.ts`, `src/types.ts`, `src/index.css`, `index.html`,
  `src/components/LogoMark.tsx`, `supabase/schema.sql`, `package.json`, `vite.config.ts`,
  `tsconfig.json`, `vercel.json`, `AGENTS.md`, `README.md`, `PLAN.md`,
  `src/lib/scoring.test.ts`, `src/App.test.tsx`. No product code was edited.

## Recommendation: FAIL — do not merge yet

The core is sound: deterministic scoring, evidence graded separately, no fake
stats/testimonials/checkout found in code, sample labelled, hypotheses mostly separated.
`npm test` and `npm run build` both pass (below).

It still fails merge as a **real product** (per `AGENTS.md`: "not a demo") because of
data-integrity defects a real user can hit on day one: starting a "new" audit can silently
overwrite a saved evaluation, a malformed JSON import or corrupted localStorage entry can
crash the app, and storage failure is swallowed while the UI says "Saved". Those are
fixable in a small pass; re-review after Blockers 1–3 are fixed and covered by tests.
This is a fail on robustness, not on the concept or the scoring maths.

## What was actually run

| Command | Result |
|---|---|
| `npm test` | **Pass** — 2 files, 12/12 tests (9 scoring/engine, 3 App flow). Repeated `Not implemented: Window's scrollTo()` stderr noise from jsdom (`src/App.tsx:742` scroll effect is unmocked in tests). |
| `npm run build` | **Pass** — `tsc --noEmit && vite build`; JS 298.29 kB (gzip 92.48 kB), CSS 24.15 kB (gzip 5.47 kB), single chunk. |
| `npm run lint` | **Pass** — it is only `tsc --noEmit`; there is no ESLint/Prettier config in the repo. |

Not run / not checked: no browser, no phone/desktop viewport, no screen reader, no axe,
no live deploy, no print preview, no performance trace, no verification of the Opportunity
Library source claims against their URLs. Anything visual below is inferred from code and
labelled as such.

## Gate verdicts UI-QG-06 … UI-QG-11

**The gate definitions are not in this repo.** A search for `UI-QG` across the rebuild tree
returns nothing, and no UI Engineering Specification ships with it. Without the gate text I
cannot honestly pass or fail a named gate, so every gate is **NOT CHECKED** as a gate.
The right-hand column is the code-level evidence that would feed whichever gate covers that
area — it is not a gate pass and must not be recorded as one.

| Gate | Verdict | Code-level evidence available (proxy only) | Still needed |
|---|---|---|---|
| UI-QG-06 | **NOT CHECKED** | Responsive structure exists in code: `md:`/`lg:` breakpoints, mobile bottom nav (`src/App.tsx:862`), compare table scrolls (`overflow-x-auto`, `src/App.tsx:525`). But see mobile findings M1–M2. | Gate definition + real phone/desktop visual check |
| UI-QG-07 | **NOT CHECKED** | Semantic landmarks, labels, `aria-pressed`, `aria-current`, reduced-motion CSS (`src/index.css:64-66`). But see a11y findings A1–A6. | Gate definition + keyboard/screen-reader/axe pass |
| UI-QG-08 | **NOT CHECKED** | Empty states exist for Saved (`src/App.tsx:461-469`) and Sprint (`src/App.tsx:571-579`); no loading/error states exist because v1 is local-only — and storage errors are silently swallowed (Blocker 3). | Gate definition + state-by-state check |
| UI-QG-09 | **NOT CHECKED** | Build output measured above (92.48 kB gzip JS, one chunk, Google Fonts external). No budget is stated in the repo to judge against. | Gate definition + live performance trace |
| UI-QG-10 | **NOT CHECKED** | Content honesty is strong in code (no fake stats/testimonials/checkout; waitlist mailto; SAMPLE labelling) with the exceptions in M4–M5. Source claims in `opportunities.ts` were **not** re-verified against URLs in this review. | Gate definition + source verification |
| UI-QG-11 | **NOT CHECKED** | Tests/build pass as above; coverage is thin (see Test gaps). No CI config in repo, so "must pass before push" (`AGENTS.md`) is unenforced by tooling. | Gate definition + coverage/CI evidence |

## Blockers (fix before merge)

### B1. "New audit" paths can silently overwrite a saved evaluation — High
Only the desktop header button resets the draft (`src/App.tsx:795`, hidden below `lg`).
Every other entry to the audit — landing CTAs (`src/App.tsx:118,226`), pricing Free Audit,
Saved Ideas "New audit" (`src/App.tsx:457`), Sprint empty state — calls `go('audit')` with
`editingId` and `draft` untouched. After saving/editing one idea, tapping "Audit my idea"
reopens that same idea, and Save overwrites it (`saveDraft`, `src/App.tsx:746-759`) while
the user believes they started a new one. On mobile there is no reset path at all except
Opportunities → "Audit this opportunity". Related: deleting the evaluation currently being
edited leaves a stale `editingId`; the next Save maps over nothing yet still announces
"Updated. Find it under Saved Ideas." — silent data loss with a success message
(`src/App.tsx:746-752,808`).

### B2. Import and localStorage are trusted without schema validation — High
Import accepts any array item with truthy `input` and `id` (`src/App.tsx:432-439`), and
`loadEvaluations` returns any parsed array as `Evaluation[]` (`src/lib/engine.ts:130-139`).
A hand-edited, truncated, older-version, or wrong-file import (e.g. missing
`input.answers`, `sprintTasks`, or `tracker`) then crashes rendering in
`scoreAudit`/`SprintView`/`planMarkdown` — and because the bad list is persisted by the
save effect (`src/App.tsx:741`), the crash survives reload: the user's whole library is
bricked until they clear site data. Duplicate IDs inside one import are also not deduped
(dedupe only checks against existing items, `src/App.tsx:809`), producing duplicate React
keys and edits/deletes that hit multiple records. There is no schema version field, so the
first future shape change breaks every existing user's stored data the same way.

### B3. Storage failure is swallowed while the UI claims success — High
`saveEvaluations` catches and discards all errors (`src/lib/engine.ts:141-147`); the UI
still shows "Saved on this device" (`src/App.tsx:758`). Quota-full or blocked storage
(private mode, in-app browsers — realistic for WhatsApp-shared links in Ghana/UAE) means
the audit exists only in memory and vanishes on refresh, after being told it saved.
Worse, if stored JSON is corrupt, `loadEvaluations` returns `[]` and the mount effect
immediately overwrites the corrupt-but-recoverable payload with `[]` (`src/App.tsx:735,741`).

## Medium findings

### M1. Mobile: live verdict and Save are at the very bottom of a long form
The audit grid is single-column below `lg`, with the verdict/save aside after all six
criterion cards and the evidence card (`src/App.tsx:267,375`). `sticky top-24` does not
help until the user has already scrolled past the form. On the phone-first market this
product targets, the user answers 18 questions with no visible score and no save button.
A compact sticky score/save bar on mobile is the fix to evaluate (visual check needed).

### M2. Mobile: fixed bottom nav covers the footer end
`main` gets `pb-24 md:pb-0` (`src/App.tsx:800`) but the footer after it has no bottom
padding, so the fixed mobile nav (`src/App.tsx:862`) obscures the last footer lines
(copyright/local-first note) at full scroll. Code-inferred; confirm visually.

### M3. Unanswered questions are indistinguishable from worst answers
`emptyAnswers()` defaults every question to 0 points (`src/lib/scoring.ts:153-160`), so a
fresh audit renders all 18 "worst" options as `aria-pressed=true` and shows a live
**Kill, 6/30** verdict before the user answers anything; a blank audit can be saved as if
assessed. There is no completeness state ("answer all 18 to get a verdict"). For a product
whose credibility is the verdict, presenting an unanswered form as a Kill judgement is a
product-integrity issue, not just UX. (The 1–5 mapping itself is transparent and tested:
0–6 pts → 1,2,2,3,4,4,5; note the plateaus at 1–2 and 4–5 pts mean some answer
improvements visibly change nothing.)

### M4. Opportunity "why now" and audit handoff blur fact/hypothesis labelling
`whyNow` strings contain verified claims (deadlines, penalties, enforcement dates) but are
rendered outside the "Verified facts + sources" box with no inline source/date
(`src/App.tsx:680`; data `src/data/opportunities.ts:16,46,76,106,142,172`), against the
repo rule that verified facts carry source+date+URL and everything else is labelled
hypothesis. The card header does say "FWXplus hypothesis — validate", which partly covers
it, but a reader cannot tell which `whyNow` clause is sourced. Also: each opportunity's
`hypothesis` field is never rendered anywhere, and "Audit this opportunity" strips the
"Hypothesis:" prefix and seeds buyer/problem as plain user input (`src/App.tsx:700,824-828`)
— if saved/exported, a FWXplus hypothesis becomes an asserted fact in PLAN.md with no
provenance flag.

### M5. Sample labelling can be lost; sample duplicates on every load
`loadSample` immediately persists a new sample evaluation on every click
(`src/App.tsx:761-770`) — repeated taps stack duplicate SAMPLE records. Editing then saving
clears `sample` unconditionally (`src/App.tsx:749`), even if the user changed nothing, so
sample content can lose its SAMPLE label in Saved/PLAN.md while still containing sample
figures. The audit view itself has no SAMPLE banner beyond the idea name/evidence text.

### M6. Evidence grade is gameable and "High confidence" overstates self-report
`sourceCount` counts any line starting `http(s)://` — duplicates of the same URL count
three times, no URL parsing/dedup (`src/lib/scoring.ts:173-178`). Grade B (the Build-ready
gate) is reachable with 3 copies of one link + 10 self-reported interviews + a verbal yes.
Interviews, paid evidence, and notes length (≥80 chars of anything) are all self-attested
with no cross-check (e.g. "paid pilot" alongside WTP answers of 0). That is partly inherent
to a self-serve tool, but the UI copy "Each link strengthens the evidence grade"
(`src/App.tsx:356`) actively teaches gaming, and deriving **Confidence: High** purely from
this grade (`src/lib/scoring.ts:202`) overstates what was verified. At minimum dedupe/parse
URLs and consider "self-reported" wording next to confidence.

### M7. Sprint verdict accepts impossible/fractional counts; some states never resolve
Tracker inputs clamp at ≥0 but allow decimals and any relationship between fields
(`src/App.tsx:638-644`); `sprintVerdict` (`src/lib/engine.ts:91-118`) passes with
10 interviews / 100 problem-confirmed (1000%), and "Not started" ignores price-accepted /
channel replies. A sprint at 15 interviews, 53% confirmed, 0 price-accepted, 1 commitment
stays "In progress" forever — no terminal fail once the 14 days are done. Audit
`interviewsDone` and tracker `interviewsDone` are separate counters that can contradict
each other in the same PLAN.md export. Also Day 5's detail is wrong for Build-ready ideas:
it uses `result.nextActions[1]`, which for Build-ready is the pre-sell action, not the
weakest-leg action the title promises (`src/lib/engine.ts:64` vs `src/lib/scoring.ts:248-252`).

### M8. Editing an audit leaves a stale sprint; unsaved draft is fragile
Save-on-edit updates `input` but never regenerates sprint tasks, so buyer/price/weakest-leg
text in the 14 days can describe the old version of the idea (`src/App.tsx:746-752`).
Conversely the in-progress draft is not persisted at all: refresh, accidental nav, or the
mobile browser discarding the tab loses a long audit with no warning. Sprint task *titles*
are editable but details are not, despite README's "editable tasks".

### M9. Print report is racy, side-effecting, and prints the draft — not the record
Saved → Print calls `onEdit(ev)` (navigating the user into the audit) then
`window.print()` after a fixed 150 ms (`src/App.tsx:509`), racing React's render.
`PrintReport` always renders the current `draft` (`src/App.tsx:711-731,816`), so printing
from Home/Saved/Sprint via the browser menu prints a blank or stale draft. The report also
omits evidence notes, sources, sprint and tracker that PLAN.md includes.

### M10. No URL routing — back button, refresh, and sharing lose the view
View is component state only (`src/App.tsx:734`); `vercel.json` rewrites everything to
`index.html`, so deep links all land on Home, browser Back leaves the app instead of
returning a view, and refresh mid-audit resets to Home (compounding M8).

### M11. Supabase schema: users could self-assign a paid plan (future risk, not live)
In `supabase/schema.sql`, the `profiles` policy is `for all` on the user's own row with no
column restriction, so once connected, any authenticated user could insert/update their
own profile with `plan='team'`. If billing/entitlement ever reads `profiles.plan`, that is
a privilege-escalation hole. Fix before connecting: restrict plan writes to service role.
Also `evaluations.input` jsonb is unbounded/unvalidated (same schema-validation need as B2),
and the `touch_updated_at` function sets no `search_path`. Schema is explicitly not
connected in v1, so this is a pre-launch fix, not a live vulnerability.

## Low findings

- **L1. Weakest-leg ties are arbitrary.** Equal scores resolve by criteria declaration
  order and only two are shown (`src/lib/scoring.ts:213`); a third equally weak leg gets no
  kill criterion or next action, with no indication of the tie.
- **L2. PLAN.md injection/formatting.** User text is interpolated raw
  (`src/lib/engine.ts:154-220`): newlines/headings in idea name or notes break the document
  structure; non-URL source lines are exported as sources. Date uses UTC
  (`toISOString().slice(0,10)`), which can differ from the user's Dubai/Ghana date near
  midnight. Every export is named `PLAN.md` / `innovation-engine-export.json`, so successive
  downloads overwrite/confuse; `download()` revokes the object URL synchronously after
  click (`src/lib/engine.ts:149-156`), which is flaky in some Safari versions.
- **L3. `uid()`** is `Math.random` + timestamp (`src/lib/engine.ts:5-7`) — adequate for
  local IDs, not collision-proof across imports (see B2).
- **L4. SEO/social.** `og:image`/`apple-touch-icon` point at `/logo.svg` (relative, SVG —
  most social crawlers want absolute raster), no `og:url`, canonical, robots, or sitemap.
  (A separate SEO review exists at `docs/reviews/seo-social-ciaas.md`; not duplicated here.)
- **L5. Performance shape.** One 298 kB JS chunk ships Landing+Audit+Saved+Sprint+
  Opportunities to every visitor; three Google Font families load from a third-party origin
  (privacy/offline/Ghana-connectivity consideration; `display=swap` is set). No code
  splitting. Acceptable for v1, worth a budget before Pro.
- **L6. No security headers** in `vercel.json` (CSP etc.). No `dangerouslySetInnerHTML`
  anywhere and React escaping covers imported text — good. External links use
  `rel="noreferrer"` — good. localStorage holds business ideas unencrypted on-device;
  the UI is honest about local-only storage, which is the right v1 posture.
- **L7. Native `alert`/`confirm`** for import errors and delete (`src/App.tsx:437,514`) —
  functional, off-brand, and untestable in jsdom without mocks.

## Accessibility findings

Positives first: real `<button>`/`<fieldset>`/`<legend>`/`<label>` usage, `aria-pressed`
on option and filter buttons, `aria-current` on nav, `role="status"` on the saved note,
decorative icons `aria-hidden`, `prefers-reduced-motion` honoured, `lang="en"`, viewport
meta present. Computed contrast (from `src/index.css` tokens): sage on ink 8.62:1,
goldsoft on ink 11.9:1, cream/70 on panel ≈7.9:1 — all pass AA. Exceptions and gaps:

- **A1. Kill badge fails contrast.** White text on clay `#c96f4a` is 3.59:1
  (`src/App.tsx:36-45`) — below AA 4.5:1 for 14px bold text. Darken clay or use ink text.
  Done sprint tasks at `opacity-60` (`src/App.tsx:606`) similarly drop small text toward
  the floor.
- **A2. ScoreBar label is not exposed.** `aria-label` on a plain `<div>` with no role is
  ignored by assistive tech (`src/App.tsx:51-58`). In Saved/weakest-legs the bars have no
  text equivalent (only the total is text). Use `role="img"` or visually-hidden text.
- **A3. Live verdict is not announced.** Score/verdict/evidence change on every answer but
  nothing is `aria-live` (`src/App.tsx:375-413`); a screen-reader user gets no feedback
  that their answer changed the verdict. A polite, debounced summary would fix it without
  chatter.
- **A4. No focus management on view change.** Navigation scrolls to top
  (`src/App.tsx:742`) but focus stays on the clicked control — or drops to `<body>` when
  the clicked CTA unmounts (landing → audit). Headings are not focused, document title
  never changes, and there is no skip link. Keyboard/screen-reader users must re-orient
  from scratch each view.
- **A5. 54 tab stops in the audit.** Each of the 18 questions is three buttons
  (`src/App.tsx:320-341`) rather than a radio group with arrow-key navigation. Operable,
  but punishing by keyboard/switch. No explicit `:focus-visible` style for
  buttons/links/summary/checkboxes in `src/index.css` (only `.field:focus`); reliance on
  browser default outline should be verified visually per browser.
- **A6. Touch targets / text size on mobile.** Bottom-nav labels are 11px with ~40px
  height (`src/App.tsx:862-872`); saved-card action buttons are ~36px tall; compare
  checkbox and footer links are small. Below the 44px platform guidance Isaac's iPhone
  users will feel. New-tab links (sources, fwxplus.com, GitHub) give no warning.
  Compare table lacks `<caption>`/`scope` (`src/App.tsx:528-555`).

## Test gaps

Current suite (12 tests) covers the happy core well: points mapping, blank→Kill,
strong→Build-ready, thin-evidence veto, fatal criterion, determinism, sprint length,
pass/fail exemplars, PLAN.md contents, landing pricing, one audit→save→sprint→saved flow,
opportunity labelling counts. Missing, in priority order:

1. **The blocker behaviours above** — new-audit reset, malformed/duplicate import,
   corrupt storage, storage-throws. None are tested; all three blockers would have been
   caught by tests here.
2. **Boundary values** — total 23 vs 24, criterion score 2 vs 3 at total ≥24, evidence
   grade B/C boundary (4 vs 5 points), Kill at total 17 vs 18, sprint thresholds at
   exactly 60%/10 interviews/3 price/2 commitments, "In progress" state (untested).
3. **Flows** — edit existing, delete, compare selection, import/export round-trip, sample
   load, opportunity filter + "Audit this opportunity", tracker editing, sprint task
   toggle/edit, print.
4. **No a11y, visual, or responsive tests**, no coverage reporting configured, no CI.
   `src/App.test.tsx:24` comment claims answering "the strongest option on the first
   question of each criterion block" but the test clicks one button — the comment
   overstates the test. `queryByText(/testimonial/i)` absence check is weak evidence for
   "no fake testimonials". Mock `window.scrollTo` to silence stderr noise so real warnings
   stay visible.

## What is genuinely good (keep)

- Deterministic, explainable scoring with reasons per criterion; evidence grade and
  confidence shown separately and able to veto Build-ready (`src/lib/scoring.ts:208-269`).
- Honest product surface: no fake stats/testimonials/logos/checkout found in code; Pro/Team
  are waitlist mailto with launch pricing labelled; local-first limits stated in FAQ/footer.
- Counts-only tracker with a clear PII warning (`src/App.tsx:629-633`); evidence form also
  warns against pasting personal data.
- TypeScript strict + `noUnusedLocals/Parameters`; build enforces typecheck.
- Opportunity data model separates `verifiedFacts` (claim/source/date/URL) from hypotheses
  in the data file itself, even where rendering blurs it (M4).

## Suggested fix order

1. B1 (single `startNewAudit()` used by every entry point; clear stale editing/sprint IDs
   on delete) + tests.
2. B2/B3 (validate/normalise evaluations on load and import with a schema version; surface
   storage errors in UI; never overwrite unparseable stored data) + tests.
3. M3 (unanswered state) and M1/M2 (mobile verdict bar, footer padding) — then a real
   phone + desktop visual pass, which this review did not do.
4. M4–M7 labelling/validation fixes; A1–A3 accessibility fixes.
5. Supply the UI-QG-06…11 definitions (or the UI Engineering Specification) with the
   re-review request so gates can be judged as gates, not proxies.

**Not checked, restated:** visual rendering at any viewport, keyboard-only completion,
screen readers, axe, print output, live deployment, Opportunity source URLs against their
claims, and gate compliance UI-QG-06…11 (definitions absent from repo).
