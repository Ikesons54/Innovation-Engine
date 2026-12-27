# PI Canonical Record — Innovation Engine (FWXplus)

- **Role / author function:** Product Intelligence lead + Opportunity Discovery/Research
- **Date of record:** 27 December 2026
- **Status of this document:** Canonical PI record for the venture, written at rebuild.
  It is a record and a recommendation, not a launch approval.
- **Sources used:** `README.md`, `PLAN.md`, `AGENTS.md`, `src/lib/scoring.ts`, and
  `src/data/opportunities.ts` in this repo (all as of 27 Dec 2026). No other market
  research was used for this record, and **no market-size, demand, or
  willingness-to-pay numbers are claimed anywhere in it** — none have been verified.
- **Rubric note (read first):** FWXplus HQ's internal standard (its own evidence/scoring
  rules and 8-factor score, per HQ governance FWX-GOV-001) is **separate** from this
  product's six-criterion rubric. HQ has not adopted the product rubric, and this record
  does not claim otherwise. Section 4 scores the venture with the *product's* rubric
  because the venture should be able to pass its own tool; that score is not an HQ gate
  score and must not be quoted as one.

---

## 1. Governance profile recommendation

**Recommendation: Standard now, with named triggers that escalate it to Advanced.**

| Profile | Fit today? | Why |
|---|---|---|
| Lightweight | No | This is a public-facing venture product carrying public pricing (GH₵149 / AED 79 Pro), public opportunity briefs that touch regulated topics (UAE e-invoicing/tax, Ghana rent control, health licensing), and a waitlist that collects contact emails. A wrong public claim here is a reputational and potentially legal problem, not a card-change problem. |
| **Standard** | **Yes — recommended** | Public product, real pricing claims, user-entered business data (currently local-only), and sourced-content obligations — but no payments, no accounts, no server-side personal data, no regulated activity, and no AI output in v1. Standard oversight (canonical record, evidence rules, gate tracking, founder approval before spend/paid launch/public claims) matches the actual risk surface. |
| Advanced | Not yet — trigger-based | Escalate to Advanced the moment any of these ship or are approved: (a) accounts/cloud sync holding user data server-side (Supabase roadmap), (b) payments (Paystack/Stripe roadmap), (c) AI-assisted research output shown to users, (d) WhatsApp messaging to users, (e) an evidence-review service where FWXplus staff see customers' venture data, or (f) paid marketing/public claims beyond the product itself. Each adds personal-data, money, or advice-like-output risk that Standard was not sized for. |
| Critical | No | Nothing in v1 moves money, holds high-risk data, needs a licence, or can cause the kind of harm Critical exists for. Revisit only if the product ever handles payments on behalf of users, regulated advice, or sensitive personal data at scale. |

**Standing approvals already in force** (per `AGENTS.md`, Isaac, 27 Dec 2026): build,
pull and merge for this repo; Vercel/Supabase free tiers; spend GH₵0 / AED 0. Anything
that spends money, contacts people, or makes public claims beyond the product itself
needs Isaac's explicit yes. High-risk changes (auth, payments, PII handling, live-DB
migrations) stop for human approval first. This record does not widen those approvals.

---

## 2. Canonical record

- **Venture:** Innovation Engine — Frameworks x+ (FWXplus). Tagline: "Analyze.
  Structure. Execute." Positioning: "Kill weak ideas early. Validate before you build."
- **One-line summary:** Evidence-first venture validation for Ghana + UAE founders, SME
  owners and small teams: score an idea on six criteria, grade the evidence separately,
  and run a 14-day validation sprint before building.
- **Problem (hypothesis, internal observation — not a market statistic):** Founders
  build before validating willingness-to-pay, then discover the truth expensively.
  FWXplus reports seeing this pattern across its Ghana/UAE client and venture work
  (`PLAN.md` §2). No external number supports the size or frequency of this problem;
  see Unknowns (§6).
- **Economic buyer (hypothesis):** Founder / SME owner / small-team lead deciding what
  to build next, in Ghana or the UAE. Who exactly pays — the founder personally, the
  business, or an accelerator/coach buying for a cohort — is untested.
- **Current workaround (assumed, unmeasured):** Gut feel, spreadsheets, generic AI chat,
  mentors/coaches, or simply building and finding out. The cost of that workaround to
  the buyer has not been measured for this venture.
- **Hypothesis:** A transparent, deterministic audit (18 guided questions, six criteria,
  /30, evidence grade A–D and confidence shown separately, evidence can veto
  "Build-ready") plus a generated 14-day validation sprint is valuable enough that
  Ghana/UAE founders will (a) complete an audit, (b) actually run the sprint, and
  (c) pay for Pro. All three legs are unproven as of 27 Dec 2026.
- **What v1 actually is (27 Dec 2026, per `README.md`/`PLAN.md`):** Idea Audit with
  deterministic scoring (no AI verdict, no simulated research); saved evaluations in
  `localStorage` with compare, JSON export/import, generated `PLAN.md` export and print
  report; 14-day Validation Sprint generator with counts-only results tracker (with a
  no-PII warning) and computed pass/fail thresholds; Opportunity Library of six sourced
  Ghana/UAE briefs with facts separated from hypotheses; landing with pricing and FAQ.
  No accounts, no cloud sync, no payments, no AI research in v1 — and none faked.
- **Pricing (launch pricing, as published in the product):**
  - Free Audit: GH₵0 / AED 0 — live.
  - **Pro: GH₵149/mo / AED 79/mo** — waitlist only (email to info@fwxplus.com), no checkout.
  - Team: GH₵449/mo / AED 229/mo — waitlist only.
  These prices are a hypothesis to test, not a validated price. Nobody has paid them.
- **Distribution (assumed):** FWXplus website/audience, FWXplus client and venture
  network, and word of mouth among Ghana/UAE founders. No channel has been tested yet.
- **Decision on record (`PLAN.md`):** `VALIDATE_WITH_REAL_USERS`. This PI record agrees
  with that decision and, in §4, downgrades the stated confidence (see below).
- **Human approval required before:** any spend, paid launch, contacting prospective
  users at scale, or public claims beyond the product itself.

---

## 3. Sourced facts — and what they do *not* prove

The only sourced/dated external facts available to this record are the verified facts in
`src/data/opportunities.ts` (checked 27 Dec 2026). They evidence **deadline and
compliance pressure in adjacent Ghana/UAE SME markets** — the raw material of the
Opportunity Library. They do **not** evidence demand for, or willingness to pay for,
Innovation Engine itself, and must not be cited as if they do.

1. **UAE e-invoicing (SMEs):** Persons with annual revenue below AED 50,000,000 must
   appoint an Accredited Service Provider by 31 March 2027 and implement electronic
   invoicing by 1 July 2027 (UAE Ministry of Finance, UAE Electronic Invoicing
   Guidelines v2.1, 25 Nov 2026 — https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf).
   Non-implementation carries AED 5,000 for the first instance and AED 5,000/month of
   continued non-compliance, capped at AED 50,000 within 12 consecutive months (UAE
   Cabinet Decision No. 173 of 2026, via Ministry of Finance, 2026 —
   https://mof.gov.ae/wp-content/uploads/2026/10/Cabinet-Decision-No.-173-of-2026-On-the-Violations-and-Administrative-Penalties-Resulting-from-Violation-of-the-Legislation-Regulating-the-Electronic-Invoicing-System_En.pdf).
2. **Ghana tenancy/rent records:** The Rent Control Department directed landlords to
   regularise tenancy/property records by 30 Nov 2026 and issue prescribed rent cards
   from 17 Aug 2026, with administrative-service applications liable to be deferred or
   rejected (Ghanaian Times reporting the Rent Control Department statement, 12 Aug
   2026 — https://ghanaiantimes.com.gh/rent-control-sets-nov-30-deadline-for-landlords/amp/).
   The same report cites Rent Act 1963 (Act 220) s.20(1) (rent cards within seven days
   for monthly-or-shorter tenancies) and PNDCL 138 s.4 (register tenancy agreements
   within 14 days). Uptake after the deadline was not verified.
3. **Ghana MoMo scale:** Mobile-money transaction value rose 50.8% in 2025 to
   GH¢4,538,825.51 million, volume up 20.0% to 9,703.71 million transactions (Bank of
   Ghana, Payment Systems Oversight Annual Report 2025, listing date 29 Aug 2026 —
   https://www.bog.gov.gh/wp-content/uploads/2026/08/Payment-Systems-Annual-Report-2025.pdf).
   The Electronic Transfer Levy was repealed in April 2025 (Ghana Revenue Authority,
   Apr 2025 — https://gra.gov.gh/news/portfolio/electronic-transfer-levy-repealed-in-april-2025/).
   The size of merchant-reconciliation pain itself is explicitly not verified.
4. **UAE SME tax compliance:** Small Business Relief treats an eligible resident person
   as having no taxable income at revenue ≤ AED 3 million (relevant and all previous
   periods), but registration, simplified returns and records are still required (UAE
   Federal Tax Authority media centre, 3 Aug 2026 —
   https://tax.gov.ae/en/media.centre/news/fta.confirms.taxable.persons.eligible.for.the.small.business.relief.must.submit.simplified.corporate.tax.returns.within.prescribed.legal.deadline.aspx).
   VAT registration is mandatory above AED 375,000 taxable supplies/imports (voluntary
   at AED 187,500) (UAE FTA FAQ, no publication date shown, checked 27 Dec 2026 —
   https://tax.gov.ae/en/faq.aspx?keyword=UAE). Corporate tax is 0% up to AED 375,000
   taxable income and 9% above (UAE FTA Basic Tax Information Bulletin: Small Business,
   2026 V5 — https://tax.gov.ae/datafolder/Files/Pdf/2026/CT_TaxB_ulletin_EN_V5.pdf).
5. **UAE clinic/pharmacy licensing:** DHA professional licence renewal requires annual
   CPD (40 points physicians/dentists, 20 nurses/pharmacists, 10 allied/TCAM) and
   cannot proceed if CPD is unmet (Dubai Health Authority, Manual for Licensing
   Healthcare Professionals v1.2, 8 May 2025 —
   https://www.dha.gov.ae/uploads/052025/Manual%20For%20Licensing%20Healthcare%20Professionals-Final202555984.pdf).
   MOHAP community/compounding pharmacy licence renewal requires, among other items,
   valid pharmacist and commercial licences, civil-defence certificate, and Tatmeen
   and Riayati registration copies; published fees AED 100 application + AED 7,500
   renewal, 3-working-day completion (UAE Ministry of Health and Prevention service
   page, no publication date shown, checked 27 Dec 2026 —
   https://mohap.gov.ae/en/w/renewal-of-a-pharmaceutical-facility-license).
6. **Ghana school fee collection:** The same Bank of Ghana MoMo figures as (3) apply.
   The school-specific workflow description comes from a vendor guide (Fusadems,
   9 Nov 2026 — https://www.fusadems.com/blog/collect-school-fees-mobile-money) and is
   labelled in the source file as a lead, not independent market evidence. School
   demand and willingness to pay are not verified.

Everything else in `opportunities.ts` — each brief's problem, economic buyer, and
hypothesis — is labelled there as "FWXplus hypothesis — validate," and this record
keeps that label.

---

## 4. EVIDENCE-AND-SCORING style assessment of the venture itself

Scored with the product's own six criteria (`src/lib/scoring.ts`: 3 guided questions
per criterion, 0–2 points each, 0–6 points → 1–5 score; pass bar ≥24/30, no criterion
below 3, evidence grade B or better). Answers below are the honest ones available on
27 Dec 2026, not the flattering ones.

| # | Criterion | Guided answers (points) | Score /5 | Basis |
|---|---|---|---|---|
| 1 | Pain Frequency | Monthly/weekly at most — a build/no-build decision is episodic per founder (1); ignoring it loses time/money (1); no deadline or enforcement date forces validation (0) | **2** | Pain is real when it bites but infrequent and not deadline-driven. Internal observation only; frequency never counted with buyers. |
| 2 | Willingness-to-Pay Evidence | Workaround costs time, cash spend unproven (1); no invoice/receipt/price list seen (0); nobody has committed to GH₵149/AED 79 — waitlist not yet tested (0) | **2** | Weakest leg, jointly. Zero paid evidence, zero commitments, zero price conversations recorded. |
| 3 | Infrastructure Feasibility | Ships with tools FWXplus controls (2); works in the browser buyers already have (2); narrow v1 was obvious and is built (2) | **5** | Strongest leg. v1 exists, local-first, no partner API/licence/hardware dependency. |
| 4 | Competitive Gap | Buyers use spreadsheets, gut feel, generic AI chat (1); clear local wedge exists on paper — Ghana/UAE criteria, MoMo/WhatsApp/compliance context, sourced opportunity briefs (2); a big platform could copy the generic audit as a free feature easily (0) | **3** | Wedge is nameable but unproven: nobody has yet chosen this *because* of the local wedge. |
| 5 | Compliance Simplicity | No licence needed to sell a validation tool (2); some personal data (waitlist emails; user-entered business data stays on-device in v1) (1); rules clear and light at this scope (2) | **4** | Light today. Score falls when accounts/payments/AI output arrive — hence the Advanced triggers in §1. |
| 6 | Distribution Access | Broad channel only so far (FWXplus site/audience) — first 50 buyers not named (1); weak-to-warm ties via FWXplus network (1); some clustering among Ghana/UAE founder communities (1) | **3** | No named list of 20 reachable buyers, no tested channel, no referral evidence. |

**Total: 19/30 → verdict by the product's own rules: "Validate first"** (below the
24/30 pass bar; two criteria below 3). This venture would not pass its own Build-ready
bar today, and this record does not pretend otherwise. Note the sequence risk plainly:
v1 was built before demand validation, so the remaining question is not "can we build
it" (answered) but "will anyone use it, run the sprint, and pay" (unanswered).

### Evidence quality (separate from score)

- **Product-formula grade:** counting the Opportunity Library's source links (≥3) and
  substantive evidence notes, with 0 buyer interviews and no commitment evidence, the
  formula in `scoring.ts` would return **grade C**.
- **PI-adjusted grade for the venture claim: D.** The attached sources evidence
  adjacent-market deadlines (§3), not buyer pain, workaround spend, or willingness to
  pay for *this* product. For the claim that matters — founders will use and pay for
  Innovation Engine — there are currently **no buyer interviews, no commitments, no
  paid evidence, and no usage data** on record. Grading that C would be exactly the
  kind of evidence inflation this product exists to prevent.
- **Confidence: Low** (separate from both score and grade). `PLAN.md` states MEDIUM;
  this record downgrades it because the two weakest criteria (Pain Frequency,
  Willingness-to-Pay) rest on internal observation alone. Confidence rises only with
  recorded buyer evidence, not with more building.

### What would change the assessment

- 10+ recorded buyer interviews (founders/SME owners, Ghana and UAE) on how they
  decide what to build and what the workaround costs them → Pain and WTP answers get
  evidence behind them; grade can move toward B.
- Named first-20 buyer list with a tested near-zero-cost channel → Distribution 3→4.
- Waitlist joins at the published GH₵149/AED 79 price, then paid pilots once payments
  exist → WTP 2→4/5; this is the single highest-value evidence to collect next.

---

## 5. Gate status G0–G7 (honest, as of 27 Dec 2026)

Gate definitions live in HQ governance, not in this repo; statuses below are PI's
reading of where the venture actually stands against each gate's intent, and are
marked where a formal HQ record does not yet exist. Nothing here should be read as a
gate formally passed in HQ unless HQ records it.

| Gate | Status | Honest basis |
|---|---|---|
| G0 — Intake / registration | **Done in substance; formalised by this record** | Isaac directed the rebuild into a real venture product on 27 Dec 2026 and chose the logo; canonical record is this document. No earlier PI canonical record existed. |
| G1 — Problem & buyer definition | **Recorded as hypothesis; not validated** | Problem and buyer are written down (§2) from internal observation. No buyer interviews on record. |
| G2 — Research / evidence | **RESEARCH_REQUIRED** | Adjacent-market facts are sourced and dated (§3). Demand, workaround-cost, competitor-pricing and WTP evidence for this venture: none collected. |
| G3 — Scoring / decision | **Scored here: 19/30, Validate first; HQ score not run** | Product-rubric assessment in §4. HQ's separate 8-factor standard has not been applied to this venture in any record available here — do not substitute the 19/30 for it. Decision on record: VALIDATE_WITH_REAL_USERS. |
| G4 — Build / prototype | **v1 built (ahead of G2/G3 evidence — sequence risk noted)** | Audit, saved evaluations, sprint, opportunity library, pricing/waitlist shipped 27 Dec 2026 per `README.md`/`PLAN.md`. Build ran ahead of demand validation; remaining spend should not. |
| G5 — Founder approval | **Partial** | Isaac's standing approval covers build/merge for this repo, free tiers, GH₵0/AED 0 spend. Paid launch, spend, outreach at scale, and public claims beyond the product: **not approved** — explicit yes required. |
| G6 — Release | **v1 released as free product; commercial release not done** | Free Audit live per repo docs (not independently re-verified for this record). Pro/Team are waitlist-only; no payments, accounts, or sync released. |
| G7 — Post-launch review | **Not reached** | No usage, waitlist, sprint-completion, or revenue data exists yet to review. First review point: 30 days after a genuine launch push (see kill criteria). |

---

## 6. Explicit unknowns

1. Whether the problem is frequent/painful enough, for a named buyer segment, to pay
   GH₵149/mo (Ghana) or AED 79/mo (UAE) — or anything.
2. Who the paying buyer actually is (founder personally vs business vs
   accelerator/coach/consultant buying for others) and whether Team pricing has any
   real buyer behind it.
3. What buyers currently spend (cash, not just time) on workarounds: coaches,
   consultants, courses, generic AI tools, or failed builds.
4. Whether users who complete an audit will run the 14-day sprint — the product's own
   stated value — or stop at the score.
5. Distribution: which channel reaches the first 50 buyers at near-zero cost, and
   whether FWXplus's existing audience converts at all.
6. Competitive reality: what Ghana/UAE founders actually use today for this decision,
   what it costs, and whether the local wedge matters to them.
7. Retention/repeat use: validation is episodic; whether a subscription (vs one-off
   fee) fits the usage pattern is untested.
8. Legal/operational setup for charging in both markets (entity, tax/VAT treatment,
   Paystack/Stripe eligibility) — FWXplus registration Ghana vs UAE is itself still
   undecided at company level.
9. Whether the Opportunity Library drives usage or is a nice-to-have; no usage data.
10. Data-protection obligations once accounts/sync/AI research ship (Ghana Data
    Protection Act / UAE PDPL applicability to stored venture data) — needs a written
    answer before Advanced-trigger features ship.

---

## 7. Kill / pivot criteria

From `PLAN.md` §6, kept verbatim in intent and made measurable:

- **Kill or pivot** if, after a genuine launch push, **fewer than 10 founders complete
  an audit and fewer than 3 join the Pro waitlist within 30 days** of that push.
  "Genuine launch push" must be defined and dated when it happens (channels used,
  audience reached) so the 30-day clock is auditable — an unannounced page does not
  start the clock, and a token post does not count as a push.
- **Pivot** if users complete audits but **nobody runs the sprint** — the sprint is the
  value; an audit-only product is a free lead magnet at best and should be repriced/
  repositioned as one, not kept as a subscription venture.
- **Kill the subscription hypothesis** (pivot to one-off/service pricing) if waitlist
  interest exists but price conversations show buyers will pay once, not monthly.
- **Stop-and-escalate** (governance, not commercial): any move to accounts, payments,
  AI output, WhatsApp messaging, or staff evidence-review without the Advanced-profile
  review and Isaac's explicit approval (§1, G5).
- **Evidence kill-line from the product's own rubric:** if 10 direct price asks to
  qualified buyers produce zero commitments and no cash workaround spend is found,
  Willingness-to-Pay stays at 2 and the venture should be killed or parked, however
  good the tool is.

---

## 8. PI recommendation (summary)

1. **Governance: Standard**, escalating to Advanced on the named triggers (§1).
2. **Decision: VALIDATE_WITH_REAL_USERS** — agree with `PLAN.md`; confidence **Low**
   until buyer evidence exists (downgraded from PLAN.md's MEDIUM, §4).
3. **Next evidence, in order:** (a) 10 buyer interviews split Ghana/UAE; (b) named
   first-20 buyer list + one tested channel; (c) dated launch push starting the
   30-day kill-criteria clock; (d) direct price asks at GH₵149/AED 79.
4. **Do not build next** (accounts, payments, AI research) until (a)–(d) return signal.
   The roadmap in `README.md` is sound engineering order but wrong venture order if
   demand evidence is still zero.
5. **HQ separation:** apply HQ's own standard/8-factor score in HQ if HQ wants a gate
   score; the 19/30 here is the product judging itself, honestly, and failing its own
   Build-ready bar — which is the correct, useful result at this stage.
