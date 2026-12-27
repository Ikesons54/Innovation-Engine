# UI Engineering Specification — Innovation Engine · Build 1.00

## Stack (ADR-001)
Existing approved stack kept: React 19 + Vite + TypeScript strict + Tailwind CSS 4.
No component library theme ships; all surfaces are bespoke FWXplus tokens (see PRD
Style record). Routing: single-page view state (Home/Audit/Saved/Sprint/Opportunities);
no router dependency needed at this size.

## Layout paradigm
Editorial ledger / engine-room: dark ink, faint ruling, gold accents, Fraunces display
type, mono score labels. Desktop: sticky top nav + two-column audit with sticky live
verdict rail. Mobile: bottom tab bar, single column, verdict rail stacks below form.
Distinct from generic SaaS dashboards; identity swap test: score bars, kill criteria
and the Engine Core mark only make sense for this product.

## Components & states
- LogoMark (SVG, 24px-safe), VerdictBadge (Kill clay / Validate outline / Build gold),
  ScoreBar (5 segments, clay ≤2), option buttons (aria-pressed), cards, fields with
  gold focus ring, details/summary FAQ + verified-facts, compare table, sprint checklist.
- Empty states: Saved Ideas, Sprint (both with next action). Sample data labelled.
- Print: dedicated print report section; app chrome hidden.

## Accessibility
Semantic landmarks, labelled fields/fieldsets, aria-pressed on options, focus outlines,
colour + text for verdicts (never colour alone), reduced-motion support, touch targets
≥40px on primary actions. Contrast: cream on ink; gold on ink for large/bold text.

## Performance
Static Vite build, no backend calls in v1, system of localStorage only. Fonts via
Google Fonts with display=swap. JS ~297 kB (92 kB gzip) at Build 1.00.

## Gates
UI-QG-01..05 (spec before interface): this file + PRD + identity brief.
UI-QG-06..12 recorded per build in docs/CHANGELOG.md with real results only.
