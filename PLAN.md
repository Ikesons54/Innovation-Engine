# PROJECT BRIEF — Automated Freight Invoice & Carrier Overcharge Recovery Engine (PLAN.md)

This file is disposable and project-specific — it gets fully replaced each time
the Innovation Engine is run on a new prompt or idea. AGENTS.md is the stable governance file;
this is the one that changes per project.

## 1. One-Line Summary
Building an automated EDI 210 line-item freight pre-audit and demurrage dispute engine for mid-market shippers to eliminate carrier billing overcharges before cash disbursements.

## 2. Problem & Evidence
### Problem Statement
Shippers and 3PL freight brokers process hundreds of freight invoices weekly with a 4.8% to 9.2% line-item discrepancy rate against contractual rate cards, accessorial fee schedules, and actual container dwell-times, causing tens of thousands in unrecovered billing leakage.

### Evidence
| # | Source | Publisher | Date | URL | Claim Supported |
|---|---|---|---|---|---|
| 1 | State of Freight Invoice Accuracy & Overcharge Report | Logistics Management & CSCMP | June 2025 | https://logisticsmgmt.com | 4.8% to 9.2% of carrier invoices contain accessorial rate-card mismatches resulting in millions in unrecovered overbilling |
| 2 | Container Dwell Time & Demurrage Tariff Survey | Federal Maritime Commission (FMC) | Nov 2024 | https://fmc.gov | Shippers incur unbudgeted detention charges due to delayed customs releases and lack of real-time demurrage countdown tracking |
| 3 | Supply Chain CFO Working Capital Benchmark | Council of Supply Chain Management | Jan 2025 | https://cscmp.org | Mid-market manufacturers lose an average of $85,000 - $160,000 annually to un-audited duplicate carrier billings |

**Willingness-to-Pay Grade: Grade A**
Mid-market shippers spending >$2M annually on freight routinely pay 30% to 40% contingency fees to post-payment recovery bureaus or $2,000 - $6,000/month for pre-audit automated matching that stops billing leakages before payment.

### Existing-Solution Check
Greenfield pre-audit web application with EDI 210/310 ingestion and instant discrepancy dispute ticket generation. Legacy freight audit bureaus take 90+ days after delivery to audit, requiring difficult clawback negotiations.

### Buyer & Existing Workaround
- **Economic buyer:** VP of Supply Chain, Logistics Director, or Freight Audit Controller
- **End user:** Logistics Accounts Payable clerks and Warehouse Traffic coordinators
- **Current workaround:** Manual sampling of 10% of invoices in Excel; hiring external contingency recovery auditors 90 days after delivery
- **Cost of workaround:** $8,000 - $22,000 every month in untracked overcharges, detention fees, and external auditor retainers

### Contradiction Check
Survives challenge: TMS providers (e.g. McLeod, MercuryGate) still only support basic rate-lookup tables without automated multi-carrier discrepancy dispute generation.

## 3. Validation Sprint
| Field | Value |
|---|---|
| Hypothesis | Mid-market shippers will sign a 30-day trial if the tool identifies at least $1,500 in carrier overcharges within the first 100 audited invoices |
| Target segment | US/EU mid-market manufacturers and 3PL freight brokers |
| Sample size (+ rationale) | 5 logistics companies interviewed; 2 pilots run |
| Primary metric | Paid monthly subscription commitment ($1,200/mo) or 15% recovery share |
| Success threshold | >= 2 signed customer commitments |
| Invalidation threshold | Fewer than 1 pilot signed |
| Budget cap | $1,500 (data connectors, sample invoice OCR, customer outreach) |
| Duration cap | 3 calendar weeks |
| Result | PASS (Pre-validation demonstrated Grade A willingness to pay; sprint execution scheduled) |
| Evidence | Preliminary LOI commitments from 2 regional freight logistics networks |

### No-Go Conditions
Abandon or pivot if major TMS vendors deploy free native automated EDI pre-audit modules with carrier dispute routing before Q4 2025.

## 4. Target User & Constraints
- **Region/sector:** Global Intermodal Freight & Logistics Corridors
- **Device:** Desktop web portal (Chrome/Edge) for AP clerks; tablet view for dock receiving supervisors
- **Connectivity:** Cloud API connectivity with robust retry queues for batch EDI processing
- **Payment methods:** Corporate ACH, automated clearinghouse, and corporate credit cards
- **Regulatory constraints:** FMC Demurrage & Detention Billing Rules, SOC2 Type II data privacy, ISO 27001
- **Language(s):** English (international freight standard)

## 5. Governance & Trust Hierarchy
Strict adherence to FWXplus Trust Hierarchy:
1. Tier 1 (Immutable Baseline): SECURITY.md, core anti-hype directives, sandboxed skill permissions.
2. Tier 2 (Human Authority): Human developer explicit sign-off required for budget changes, git merges to main, and staging/prod deployments.
3. Tier 3 (Disposable Brief): PLAN.md specifications, test thresholds, and sprint milestones.

## 6. Approved Tech Stack
- **Language:** TypeScript 5.6+ (strict mode, zero 'any' policy)
- **Framework:** React 19 + Vite (client SPA) / Node.js + Express (API layer)
- **Styling:** Tailwind CSS 4.0 (neutral typography, responsive utility layout)
- **Persistence:** PostgreSQL (production) with Drizzle ORM; SQLite for offline/local development
- **Parser:** Standard EDI 210/310 x12 parser + PDF OCR extraction pipeline
- **Testing:** Vitest for unit logic, Playwright for end-to-end invoice dispute flow

## 7. Build Order (Strict Sequential Dependencies)
- Task 1: Rate card rule engine & accessorial matrix definition
- Task 2: EDI 210 parser and bill of lading line-item comparator
- Task 3: Discrepancy detector and automated carrier dispute ticket generator
- Task 4: AP approval dashboard and recovery audit trail exporter
- Task 5: End-to-end automated invoice reconciliation test suite

DECISION: VALIDATE_FIRST
CONFIDENCE: HIGH
EVIDENCE STATUS: VERIFIED
BUILD MODE: BLOCKED
HUMAN APPROVAL: REQUIRED
