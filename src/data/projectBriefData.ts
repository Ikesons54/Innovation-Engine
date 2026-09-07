export interface ProjectBriefSection {
  id: string;
  number: number;
  title: string;
  content: string;
  fields?: { label: string; value: string; status?: string }[];
}

export const populatedB2BProjectBrief: ProjectBriefSection[] = [
  {
    id: 'brief-summary',
    number: 1,
    title: '1. One-Line Summary',
    content: 'Building an automated EDI 210 line-item freight pre-audit and demurrage dispute engine for mid-market shippers to eliminate carrier billing overcharges before cash disbursements.'
  },
  {
    id: 'brief-problem',
    number: 2,
    title: '2. Problem & Evidence',
    content: `Problem Statement:
Shippers and 3PL freight brokers process hundreds of freight invoices weekly with a 4.8% to 9.2% line-item discrepancy rate against contractual rate cards, accessorial fee schedules, and actual container dwell-times, causing tens of thousands in unrecovered billing leakage.

Evidence Table:
1. Source: State of Freight Invoice Accuracy & Overcharge Report | Publisher: Logistics Management & CSCMP | Date: June 2025 | URL: https://logisticsmgmt.com | Claim: 4.8% to 9.2% of carrier invoices contain accessorial rate-card mismatches resulting in millions in unrecovered overbilling.
2. Source: Container Dwell Time & Demurrage Tariff Survey | Publisher: Federal Maritime Commission (FMC) | Date: Nov 2024 | URL: https://fmc.gov | Claim: Shippers incur unbudgeted detention charges due to delayed customs releases and lack of real-time demurrage countdown tracking.
3. Source: Supply Chain CFO Working Capital Benchmark | Publisher: Council of Supply Chain Management | Date: Jan 2025 | URL: https://cscmp.org | Claim: Mid-market manufacturers lose an average of $85,000 - $160,000 annually to un-audited duplicate carrier billings.

Willingness-to-Pay Grade: Grade A
Mid-market shippers spending >$2M annually on freight routinely pay 30% to 40% contingency fees to post-payment recovery bureaus or $2,000 - $6,000/month for pre-audit automated matching that stops billing leakages before payment.

Existing-Solution Check:
Greenfield pre-audit web application with EDI 210/310 ingestion and instant discrepancy dispute ticket generation. Legacy freight audit bureaus take 90+ days after delivery to audit, requiring difficult clawback negotiations.

Buyer & Existing Workaround:
• Economic buyer: VP of Supply Chain, Logistics Director, or Freight Audit Controller
• End user: Logistics Accounts Payable clerks and Warehouse Traffic coordinators
• Current workaround: Manual sampling of 10% of invoices in Excel; hiring external contingency recovery auditors 90 days after delivery
• Cost of workaround: $8,000 - $22,000 every month in untracked overcharges, detention fees, and external auditor retainers

Contradiction Check:
Survives challenge: TMS providers (e.g. McLeod, MercuryGate) still only support basic rate-lookup tables without automated multi-carrier discrepancy dispute generation.`
  },
  {
    id: 'brief-validation',
    number: 3,
    title: '3. Validation Sprint',
    content: `Validation Sprint Specifications:
• Hypothesis: Mid-market shippers will sign a 30-day trial if the tool identifies at least $1,500 in carrier overcharges within the first 100 audited invoices.
• Target segment: US/EU mid-market manufacturers and 3PL freight brokers.
• Sample size: 5 logistics companies interviewed; 2 pilots run.
• Primary metric: Paid monthly subscription commitment ($1,200/mo) or 15% recovery share.
• Success threshold: >= 2 signed customer commitments.
• Invalidation threshold: Fewer than 1 pilot signed.
• Budget cap: $1,500 (data connectors, sample invoice OCR, customer outreach).
• Duration cap: 3 calendar weeks.
• Result: PASS (Pre-validation demonstrated Grade A willingness to pay; sprint execution scheduled).
• Evidence: Preliminary LOI commitments from 2 regional freight logistics networks.

No-Go Conditions:
Abandon or pivot if major TMS vendors deploy free native automated EDI pre-audit modules with carrier dispute routing before Q4 2025.`
  },
  {
    id: 'brief-constraints',
    number: 4,
    title: '4. Target User & Constraints',
    content: `• Region/sector: Global Intermodal Freight & Logistics Corridors
• Device: Desktop web portal (Chrome/Edge) for AP clerks; tablet view for dock receiving supervisors
• Connectivity: Cloud API connectivity with robust retry queues for batch EDI processing
• Payment methods: Corporate ACH, automated clearinghouse, and corporate credit cards
• Regulatory constraints: FMC Demurrage & Detention Billing Rules, SOC2 Type II data privacy, ISO 27001`
  },
  {
    id: 'brief-governance',
    number: 5,
    title: '5. Governance & Trust Hierarchy',
    content: `Strict adherence to FWXplus Trust Hierarchy:
1. Tier 1 (Immutable Baseline): SECURITY.md, core anti-hype directives, sandboxed skill permissions.
2. Tier 2 (Human Authority): Human developer explicit sign-off required for budget changes, git merges to main, and staging/prod deployments.
3. Tier 3 (Disposable Brief): PLAN.md specifications, test thresholds, and sprint milestones.`
  },
  {
    id: 'brief-stack',
    number: 6,
    title: '6. Approved Tech Stack',
    content: `• Language: TypeScript 5.6+ (strict mode, zero 'any' policy)
• Framework: React 19 + Vite (client SPA) / Node.js + Express (API layer)
• Styling: Tailwind CSS 4.0 (neutral typography, responsive utility layout)
• Persistence: PostgreSQL (production) with Drizzle ORM; SQLite for offline/local development
• Parser: Standard EDI 210/310 x12 parser + PDF OCR extraction pipeline
• Testing: Vitest for unit logic, Playwright for end-to-end invoice dispute flow`
  },
  {
    id: 'brief-gates',
    number: 7,
    title: '7. Readiness Gates Status',
    content: `• Product validation: Pending (validation sprint in progress)
• Willingness to pay: PASSED (Grade A: verified invoice overcharge data and existing audit retainers)
• Security: PASSED (Threat model defined, tenant isolation, zero credential logging)
• Privacy: PASSED (Enterprise financial data encrypted at rest and in transit)
• Deployment: Pending (Strict human confirmation required before Cloud Run release)
• Rollback: PASSED (Documented git revert and down-migration probe verified)
• Monitoring: Pending (Cloud monitoring alerts configured post-sprint)
• Dependencies: PASSED (Pinned exact semantic versions, SBOM generated)`
  }
];

export const blankProjectBriefTemplate: ProjectBriefSection[] = [
  {
    id: 'tmpl-summary',
    number: 1,
    title: '1. One-Line Summary',
    content: 'Building [what] for [who] to solve [problem] in [region/sector].'
  },
  {
    id: 'tmpl-problem',
    number: 2,
    title: '2. Problem & Evidence',
    content: `Problem Statement:
[1-2 sentences describing the specific, quantified commercial or operational friction]

Evidence Table:
[Minimum 2 verifiable citations with URL, publisher, date, and specific metric]

Willingness-to-Pay Grade: [Grade A / Grade B / Grade C]
[Cite existing contractor spend, regulatory fines, or replacement software costs]

Buyer & Current Workaround:
• Economic buyer: [Job title of budget holder]
• End user: [Job title of daily operator]
• Current workaround: [What manual process is used today]
• Cost of workaround: [$X/month in wasted labor or penalties]`
  },
  {
    id: 'tmpl-validation',
    number: 3,
    title: '3. Validation Sprint',
    content: `• Hypothesis: [What specific value proposition is being tested]
• Target segment: [Specific buyer profile and company size]
• Sample size: [Number of interviews/demonstrations]
• Primary metric: [Paid commitment, signed LOI, or pre-order deposit]
• Success threshold: [Minimum number of successful conversions to proceed]
• Budget cap: [$X]
• Duration cap: [2-3 weeks]`
  },
  {
    id: 'tmpl-constraints',
    number: 4,
    title: '4. Target User & Constraints',
    content: `• Region/sector: [Geographic and industry scope]
• Device: [Mobile / Desktop / Hardware scanner]
• Connectivity: [Online-only / Offline-first / Intermittent]
• Payment methods: [Card / ACH / Bank wire]
• Regulatory constraints: [Applicable data privacy and industry regulations]`
  }
];
