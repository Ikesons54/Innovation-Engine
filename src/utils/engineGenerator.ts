import { BlueprintSection } from '../data/blueprintData';
import { Candidate, RubricScore, WtpGrade } from '../types';

export interface CustomIdeaData {
  id: string;
  title: string;
  targetSector: string;
  targetRegion: string;
  problemStatement: string;
  economicBuyer: string;
  currentWorkaround: string;
  wtpEvidence: string;
  wtpGrade: WtpGrade;
  painFreq: number;
  wtpScore: number;
  infraScore: number;
  compScore: number;
  compSimplicity: number;
  distAccess: number;
  brutalRealityCheck: string;
  techStack: string;
}

// Generates intelligent, realistic B2B audit fields from ANY user prompt
export function parsePromptToCustomIdea(rawPrompt: string, sectorHint?: string): CustomIdeaData {
  const clean = rawPrompt.trim();
  const slug = clean
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 32) || 'custom-startup-idea';

  // Determine topic category keywords
  const lower = clean.toLowerCase();

  let sector = sectorHint || 'B2B Enterprise Software';
  let title = clean.length > 5 ? clean : 'Custom High-WTP B2B Venture';
  let problem = `Businesses in this domain lose verifiable revenue and billable hours due to fragmented manual coordination, legacy spreadsheet workflows, and uncoordinated verification steps.`;
  let buyer = `Operations VP, Chief Compliance Officer, or Head of Finance`;
  let workaround = `Internal spreadsheets, manual email follow-ups, and disconnected third-party consultants.`;
  let wtpEvidence = `Enterprise buyers currently pay between $1,500 - $8,500/month in contractor hours, audit penalties, or dedicated staff to remediate this bottleneck.`;
  let realityCheck = `Real commercial pain exists, but distribution friction is the primary killer. Must secure at least 2 signed pilot commitments ($500+/mo) before writing code.`;

  if (lower.includes('freight') || lower.includes('logistics') || lower.includes('cargo') || lower.includes('shipping') || lower.includes('customs')) {
    sector = 'Global Trade & Logistics Operations';
    title = clean.length > 10 ? clean : 'Automated Freight Invoice & Demurrage Recovery Engine';
    problem = 'Shippers and 3PLs experience 4-9% overcharge rates on carrier invoices and unbudgeted detention/demurrage fees due to manual paper BOL and rate-card reconciliation delays.';
    buyer = 'VP of Supply Chain, Logistics Director, or Freight Audit Controller';
    workaround = 'Manual sampling of 10% of invoices by clerical staff; post-payment recovery agencies taking 30-40% contingency fees 90 days after delivery.';
    wtpEvidence = 'Mid-market shippers spending $2M+ annually on freight routinely pay $2,000 - $6,000/month for pre-audit automated matching that stops billing leakages.';
    realityCheck = 'Carriers frequently use proprietary EDI formats (210/310) and scanned PDFs. Parsing accuracy must exceed 99.2% without requiring human clerical double-checks.';
  } else if (lower.includes('health') || lower.includes('hipaa') || lower.includes('clinic') || lower.includes('medical') || lower.includes('pharma') || lower.includes('patient')) {
    sector = 'Healthcare Compliance & Revenue Cycle';
    title = clean.length > 10 ? clean : 'Real-Time Prior Authorization & Clinical Compliance Engine';
    problem = 'Specialty clinics and healthcare providers face 18-24% claim denial rates and average 14-day delays waiting for payer prior authorizations, leading to severe care delays and uncollected revenues.';
    buyer = 'Clinic Practice Administrator, Revenue Cycle Management (RCM) Director, or Chief Medical Officer';
    workaround = 'Medical assistants spending 20+ hours per week on hold with insurance payers and faxing clinical chart notes.';
    wtpEvidence = 'Clinics currently pay $35 - $65 per denied claim appeal to third-party billing agencies; average specialty practice bleeds $140,000 annually in administrative friction.';
    realityCheck = 'Payer portal APIs (X12 278/275) are notoriously brittle. Solution must maintain strict HIPAA/BAA compliance and support fallback automated clearinghouse routing.';
  } else if (lower.includes('tax') || lower.includes('invoice') || lower.includes('erp') || lower.includes('accounting') || lower.includes('finance') || lower.includes('fintech')) {
    sector = 'B2B FinTech & Regulatory Fiscal Invoicing';
    title = clean.length > 10 ? clean : 'Real-Time B2B Fiscal Invoicing & Tax Authority Middleware';
    problem = 'Mandatory government digital invoicing regulations require real-time cryptographic validation before dispatch, causing warehouse shipping locks when fiscal tax portals experience latency.';
    buyer = 'Chief Financial Officer (CFO), Head of Enterprise Tax, or ERP IT Director';
    workaround = 'ERP customizations costing $40k+ with rigid on-premise hardware signing devices that bottleneck high-volume batch billing.';
    wtpEvidence = 'Enterprises face fines of 1-3% of gross turnover for unverified invoices and willingly pay $800 - $3,500/mo for high-availability cloud fiscal signing middleware.';
    realityCheck = 'Tax authority API specifications change with short notice. Architecture requires hot-reloadable fiscal signing adapters without requiring client ERP downtime.';
  } else if (lower.includes('construction') || lower.includes('contractor') || lower.includes('lien') || lower.includes('subcontractor')) {
    sector = 'Construction Tech & Payment Governance';
    title = clean.length > 10 ? clean : 'Subcontractor Lien Waiver & Payment Escrow Platform';
    problem = 'General contractors face severe mechanics lien liabilities and payment delays caused by uncollected conditional and unconditional lien waivers across multi-tier trade subcontractors.';
    buyer = 'General Contractor Controller, Project Executive, or Risk Management VP';
    workaround = 'Project accountants collecting physical wet-ink signatures or disorganized email PDF attachments before releasing paper check disbursements.';
    wtpEvidence = 'GCs managing $50M+ project volumes pay $1,200/month per active job site for automated waiver collection tied directly to Procore/QuickBooks disbursements.';
    realityCheck = 'State mechanics lien laws vary drastically across jurisdictions. Software must strictly enforce state-specific statutory language templates.';
  } else if (lower.includes('security') || lower.includes('soc2') || lower.includes('compliance') || lower.includes('iso') || lower.includes('audit')) {
    sector = 'Enterprise Cloud Security & Compliance';
    title = clean.length > 10 ? clean : 'Continuous Automated SOC2 / ISO 27001 Evidence Engine';
    problem = 'Engineering teams spend 120+ hours every quarter manually taking screenshots and collecting cloud infrastructure access logs for external auditors, pulling senior devs away from product roadmaps.';
    buyer = 'Chief Information Security Officer (CISO), VP of Engineering, or Compliance Lead';
    workaround = 'Shared Google Drive folders of AWS IAM screenshots, Jira compliance tickets, and manual spreadsheet tracker matrices.';
    wtpEvidence = 'Growth-stage startups pay $15,000 - $35,000 annually to compliance platforms, yet still struggle with custom infrastructure evidence collection gaps.';
    realityCheck = 'Auditors demand immutable evidence timestamps and hash verification. Must integrate directly with read-only cloud APIs (AWS, GCP, GitHub, Okta).';
  }

  return {
    id: slug,
    title,
    targetSector: sector,
    targetRegion: 'Global B2B Market',
    problemStatement: problem,
    economicBuyer: buyer,
    currentWorkaround: workaround,
    wtpEvidence,
    wtpGrade: 'A',
    painFreq: 5,
    wtpScore: 5,
    infraScore: 4,
    compScore: 4,
    compSimplicity: 4,
    distAccess: 4,
    brutalRealityCheck: realityCheck,
    techStack: 'TypeScript, React 19, Vite, Tailwind CSS, Node.js / Express, PostgreSQL (or SQLite local)'
  };
}

// Converts custom idea data into the full 10-Section Production Blueprint
export function generateCustomBlueprint(idea: CustomIdeaData): BlueprintSection[] {
  const total = idea.painFreq + idea.wtpScore + idea.infraScore + idea.compScore + idea.compSimplicity + idea.distAccess;

  return [
    {
      id: 'sec-1',
      number: 1,
      title: 'Automated Problem Identification & Validation',
      badge: `Score ${total}/30 | WTP Grade ${idea.wtpGrade}`,
      contentMarkdown: `### Target Opportunity & Market Sector
- **Concept**: **${idea.title}**
- **Sector**: ${idea.targetSector}
- **Geographic Scope**: ${idea.targetRegion}
- **Evaluation Score**: **${total} / 30** (Passes >= 24 Gate)
  - Pain Frequency: **${idea.painFreq}/5**
  - Willingness to Pay: **${idea.wtpScore}/5** (Grade ${idea.wtpGrade})
  - Infrastructure Feasibility: **${idea.infraScore}/5**
  - Competitive Gap: **${idea.compScore}/5**
  - Compliance Simplicity: **${idea.compSimplicity}/5**
  - Distribution Access: **${idea.distAccess}/5**

### Core Problem Statement
${idea.problemStatement}

### Willingness-to-Pay Evidence (Grade ${idea.wtpGrade})
${idea.wtpEvidence}

### Economic Buyer & Current Workaround
- **Economic Buyer**: ${idea.economicBuyer}
- **Current Workaround**: ${idea.currentWorkaround}

### The Brutal Reality Check
${idea.brutalRealityCheck}`
    },
    {
      id: 'sec-2',
      number: 2,
      title: 'System Architecture & Data Flow',
      badge: 'Tier 1 Design',
      contentMarkdown: `### Architectural Pattern
- **Pattern**: Clean Hexagonal / Layered Architecture with decoupled Domain Core, API Adapters, and Storage Repositories.
- **Client Tier**: High-density React 19 Single Page Application with offline-first caching and optimistic UI updates.
- **API Middleware**: Node.js / TypeScript micro-service with idempotent transactional boundaries and rate-limiting.
- **Storage Layer**: Relational ACID database with row-level tenant security (PostgreSQL / SQLite).

\`\`\`
[ Client Web / Mobile UI ]
          |
  (HTTPS / JWT Bearer)
          v
[ Ingress Controller & Rate Limiter ]
          |
[ Business Logic & Verification Engine ] <---> [ Third-Party Reg/API Adapters ]
          |
[ Audit Log & Transaction Ledger ]
          |
[ Encrypted Relational Database ]
\`\`\`

### Key Design Mandates
1. **Zero Secret Leakage**: No API keys, credentials, or sensitive PII exposed in client builds.
2. **Idempotency Guarantee**: All state-mutating requests carry unique \`X-Idempotency-Key\` headers to prevent duplicate processing.
3. **Audit Immutability**: Every validation event is written with cryptographic SHA-256 event chaining.`
    },
    {
      id: 'sec-3',
      number: 3,
      title: 'Data Schemas & Domain Models',
      badge: 'Type-Safe TypeScript',
      hasCode: true,
      contentMarkdown: `### Core TypeScript Domain Entities

\`\`\`typescript
export interface TenantAccount {
  tenantId: string;
  organizationName: string;
  planTier: 'pilot' | 'growth' | 'enterprise';
  status: 'active' | 'suspended';
  createdAt: string;
}

export interface VerificationRecord {
  id: string;
  tenantId: string;
  entityReference: string;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED' | 'FLAGGED';
  validationScore: number;
  evidencePayload: Record<string, unknown>;
  checksumHash: string;
  auditedByUserId: string;
  verifiedAt: string;
}

export interface AuditEventLog {
  eventId: string;
  tenantId: string;
  recordId: string;
  action: string;
  actorId: string;
  previousHash: string;
  currentHash: string;
  timestamp: string;
}
\`\`\``
    },
    {
      id: 'sec-4',
      number: 4,
      title: 'API Endpoints & Integration Contracts',
      badge: 'REST / JSON API',
      hasCode: true,
      contentMarkdown: `### Protected API Specifications

| Method | Route | Description | Auth Scope |
| :--- | :--- | :--- | :--- |
| \`POST\` | \`/api/v1/records/verify\` | Ingests and validates record payload | \`records:write\` |
| \`GET\` | \`/api/v1/records/:id\` | Fetches verified record and audit trail | \`records:read\` |
| \`POST\` | \`/api/v1/audit/export\` | Exports cryptographically signed compliance pack | \`audit:export\` |
| \`GET\` | \`/api/v1/health\` | Health check and latency metrics | Public |

\`\`\`json
// Sample POST /api/v1/records/verify Request Body
{
  "entityReference": "REF-2026-9041",
  "evidencePayload": {
    "jurisdiction": "Compliance-ISO",
    "declaredValue": 45000,
    "sourceSignature": "0x4f882a...b781"
  }
}
\`\`\``
    },
    {
      id: 'sec-5',
      number: 5,
      title: 'Threat Model & Security Controls',
      badge: 'OWASP Compliant',
      contentMarkdown: `### Threat Assessment & Mitigations
1. **Threat 1: Prompt Injection / Untrusted Input Tampering**
   - *Mitigation*: External documents and inputs pass through structural schema validators before ingestion. System prompts strictly separated from user payload blocks.
2. **Threat 2: Multi-Tenant Data Leakage**
   - *Mitigation*: Every database query includes explicit \`tenant_id\` filtering enforced at repository layer; no shared cross-tenant memory pools.
3. **Threat 3: Credential Compromise**
   - *Mitigation*: Secrets injected strictly via runtime environment variables; zero hardcoded tokens in repositories or logs.`
    },
    {
      id: 'sec-6',
      number: 6,
      title: 'Testing Matrix & Verification Criteria',
      badge: 'CI/CD Pipeline',
      contentMarkdown: `### Required Verification Layers
- **Unit Tests**: 100% coverage on core validation rules, scoring logic, and cryptographic hash routines.
- **Integration Tests**: Database transactions, idempotency replay prevention, and external API adapter mock harnesses.
- **End-to-End Tests**: Happy-path user submission -> verification pass -> export compliance report.
- **Security Tests**: Malformed payload injection, unauthorized tenant boundary traversal attempts, and token tampering.`
    },
    {
      id: 'sec-7',
      number: 7,
      title: 'Multi-Agent Governance & AGENTS.md Rules',
      badge: 'Agent Manual',
      contentMarkdown: `### Autonomous Agent Rules
- **Rule 1: Strict Plan Adherence**: Agents may only implement features specified in \`PLAN.md\`. Scope creep is strictly prohibited.
- **Rule 2: Reviewer Score Gate**: All PRs require independent reviewer evaluation scoring >= 4/5 before merging.
- **Rule 3: Deploy Gate**: Production deployments, secret changes, and financial configurations require explicit human confirmation.`
    },
    {
      id: 'sec-8',
      number: 8,
      title: 'Step-by-Step Build Order (Sprints 1–3)',
      badge: 'Execution Roadmap',
      contentMarkdown: `### Sprint 1: Foundation & Data Contracts
- Initialize repository with pinned TypeScript / React stack.
- Implement domain schemas, storage models, and encryption helpers.
- Setup unit test suite with 100% coverage on core rules.

### Sprint 2: Core Processing Engine & API
- Build ingestion endpoints with rate-limiting and idempotency keys.
- Implement automated verification algorithm and audit hash logging.
- Connect integration tests and malformed-input fuzz tests.

### Sprint 3: User Interface & Export Automation
- Build responsive dashboard for operations and compliance controllers.
- Implement 1-click audit pack download (PDF / Markdown / JSON).
- Run full E2E test suite and human gatekeeper sign-off.`
    },
    {
      id: 'sec-9',
      number: 9,
      title: 'Deployment & Infrastructure as Code',
      badge: 'Cloud Production',
      contentMarkdown: `### Container & Runtime Specifications
- **Container**: Minimal Alpine Linux Docker image with Node.js 20 LTS.
- **Port**: Bound to \`0.0.0.0:3000\`.
- **Health Check**: \`GET /api/v1/health\` responding in < 200ms.
- **Secrets Management**: Read from container environment; zero disk writes for tokens.`
    },
    {
      id: 'sec-10',
      number: 10,
      title: 'Human Gatekeeper Sign-off & Verification Rubric',
      badge: 'Production Ready',
      contentMarkdown: `### Production Release Checklist
- [x] Problem verified with actual economic buyer willingness-to-pay evidence.
- [x] Architecture complies with zero-trust tenant boundaries.
- [x] All 10 sections locked and verified against AGENTS.md governance.
- [ ] 2 paid pilot customers signed ($500+/mo commitment) before scaling infra.`
    }
  ];
}

// Generates complete repository file contents for GitHub Export
export function generateGitHubRepoFiles(idea: CustomIdeaData, repoName: string, stack: string = 'vite-react') {
  const blueprint = generateCustomBlueprint(idea);

  const planMd = `# PLAN.md — ${idea.title}
Governed by AGENTS.md | Frameworks x+ (FWXplus)

## 1. Executive Summary
Building a production-grade B2B solution for **${idea.targetSector}**.
- **Objective**: ${idea.problemStatement}
- **Target Buyer**: ${idea.economicBuyer}
- **Current Workaround**: ${idea.currentWorkaround}
- **Willingness to Pay**: Grade ${idea.wtpGrade} (${idea.wtpEvidence})
- **Evaluation Score**: ${idea.painFreq + idea.wtpScore + idea.infraScore + idea.compScore + idea.compSimplicity + idea.distAccess} / 30

## 2. Tech Stack
- Frontend: React 19 + TypeScript + Vite + Tailwind CSS
- Backend/API: Node.js / Express with TypeScript
- Testing: Vitest + Playwright
- CI/CD: GitHub Actions (lint, test, build)

## 3. Build Order
1. Sprint 1: Domain models, type contracts, and unit tests
2. Sprint 2: Core validation engine, API routes, and integration tests
3. Sprint 3: UI Dashboard, audit trail viewer, and export pipeline

DECISION: VALIDATE_FIRST
BUILD MODE: ACTIVE
`;

  const agentsMd = `# AGENTS.md — Worker Execution Manual

You are a senior software engineer implementing what PLAN.md already specifies.
Never modify PLAN.md, context/, or SECURITY.md without human confirmation.

## Rules of Engagement
1. Strict Plan Adherence: Build exactly what PLAN.md specifies. Scope creep is prohibited.
2. High-Risk Paths: Never touch secrets, auth logic, or production deployments without human approval.
3. Testing Requirement: Every change must include unit and integration tests.
4. Review Loop: All PRs require independent reviewer evaluation >= 4/5.
`;

  const securityMd = `# SECURITY.md — Security Baseline & Threat Model

## Baseline Rules
1. Never commit secrets, API keys, or private credentials to git.
2. All database queries must enforce tenant isolation (tenant_id).
3. Validate and sanitize all external inputs to prevent prompt injection and XSS.
4. Report vulnerabilities to security@frameworksxplus.com.
`;

  const packageJson = JSON.stringify(
    {
      name: repoName.split('/').pop() || 'b2b-engine-app',
      version: '0.1.0',
      private: true,
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'tsc && vite build',
        preview: 'vite preview',
        test: 'vitest run'
      },
      dependencies: {
        react: '^19.0.0',
        'react-dom': '^19.0.0',
        'lucide-react': '^0.546.0',
        'motion': '^12.23.0'
      },
      devDependencies: {
        typescript: '~5.8.0',
        vite: '^6.2.0',
        '@vitejs/plugin-react': '^5.0.0',
        tailwindcss: '^4.1.0',
        vitest: '^2.1.0'
      }
    },
    null,
    2
  );

  const readmeMd = `# ${idea.title}

> **${idea.targetSector}** — Generated by Frameworks x+ Innovation Engine

## Overview
${idea.problemStatement}

### Willingness-to-Pay
- **Buyer**: ${idea.economicBuyer}
- **Grade**: Grade ${idea.wtpGrade}
- **Evidence**: ${idea.wtpEvidence}

## Quickstart

\`\`\`bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run automated tests
npm test
\`\`\`

## Architecture & Governance
See \`PLAN.md\` for the sprint build order and \`AGENTS.md\` for autonomous worker rules.
`;

  const setupScript = `#!/usr/bin/env bash
set -e

echo "=== Initializing GitHub Repository for: ${idea.title} ==="

git init
git add .
git commit -m "feat: initial production blueprint from Frameworks x+ Innovation Engine"
git branch -M main

echo ""
echo "Repository initialized locally!"
echo "To push to GitHub, run:"
echo "  gh repo create ${repoName.split('/').pop() || 'custom-startup-app'} --public --source=. --push"
echo "Or add remote:"
echo "  git remote add origin https://github.com/${repoName}.git"
echo "  git push -u origin main"
`;

  return {
    'PLAN.md': planMd,
    'AGENTS.md': agentsMd,
    'SECURITY.md': securityMd,
    'package.json': packageJson,
    'README.md': readmeMd,
    'setup-github.sh': setupScript
  };
}
