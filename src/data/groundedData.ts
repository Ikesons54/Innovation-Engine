import { Candidate, CandidateSearchLog, ReadinessGateItem, FinalDecisionBlock } from '../types';

export const initialSearchLog: CandidateSearchLog = {
  queriesExecuted: [
    'carrier EDI 210 freight invoice discrepancies demurrage overcharge rates 2024 2025',
    'specialty clinic prior authorization denial rates X12 278 payer guidelines',
    'real-time fiscal e-invoicing ERP bridge tax compliance API gateway latencies',
    'commercial construction mechanics lien waiver statutory compliance escrow locks',
    'SOC2 ISO 27001 continuous evidence collection automated audit screenshots'
  ],
  searchDateTime: '2026-09-06T21:05:00-07:00',
  candidatesIdentified: [
    'Global Logistics: Automated Freight Invoice & Carrier Overcharge Recovery Engine (28/30)',
    'Healthcare RCM: Specialty Clinic Real-Time Prior Authorization & Clinical Compliance Engine (27/30)',
    'FinTech & Tax: Real-Time B2B Fiscal Invoicing & Tax Authority Middleware (26/30)',
    'Construction Tech: Subcontractor Lien Waiver & Payment Escrow Platform (26/30)'
  ],
  candidatesExcluded: [
    {
      name: 'Generic B2B CRM Contact Enrichment',
      reason: 'Score 18/30 (fails >= 24 gate); Saturated market with low switching cost and low willing-to-pay margins.'
    },
    {
      name: 'Unregulated Social Media Scheduler',
      reason: 'Score 16/30 (fails >= 24 gate); High churn, commoditized APIs, zero regulatory urgency.'
    }
  ]
};

export const groundedCandidates: Candidate[] = [
  {
    id: 'freight-invoice-audit',
    country: 'Global Intermodal Corridors',
    sector: 'Cross-Border Logistics & Freight',
    title: 'Automated Freight Invoice & Carrier Overcharge Recovery Engine',
    summary: 'Shippers and 3PLs experience 4-9% overcharge rates on carrier invoices and unbudgeted detention/demurrage fees due to manual paper BOL and rate-card reconciliation delays.',
    scores: {
      painFrequency: 5,
      willingnessToPay: 5,
      infrastructureFeasibility: 5,
      competitiveGap: 5,
      complianceSimplicity: 4,
      distributionAccess: 4,
      rationales: {
        painFrequency: 'Daily operational bleeding: Shippers process hundreds of freight invoices weekly with 4-9% billing discrepancy rates.',
        willingnessToPay: 'Grade A evidence: Shippers pay 30-40% contingency fees to post-payment recovery firms or $2k-$6k/mo for pre-audit automated matching.',
        infrastructureFeasibility: 'High feasibility: Standard carrier EDI 210/310 feeds and PDF manifests parsed via modern schema extractors.',
        competitiveGap: 'Legacy freight audit bureaus take 90 days after delivery to audit; modern shippers require pre-payment reconciliation at dispatch.',
        complianceSimplicity: 'Standardized contractual tariffs and shipping line accessorial demurrage schedules.',
        distributionAccess: 'Accessible via regional freight forwarding councils and 3PL logistics networks.'
      }
    },
    totalScore: 28,
    wtpGrade: 'A',
    wtpRationale: 'Verified corporate freight audits document annual billing leakages exceeding $120,000 per mid-market shipper, supporting immediate paid pilots.',
    brutalRealityCheck: 'Carriers use varying accessorial surcharge formats (fuel, chassis split, detention). System must achieve 99.2%+ accuracy on line-item matching.',
    infrastructureConstraints: {
      connectivity: 'Solid cloud API connectivity across warehouse dispatch and logistics offices.',
      devicePreference: 'Desktop web portal for freight controllers; mobile web for warehouse dock receiving.',
      paymentMethods: 'Corporate ACH, automated clearinghouse, and corporate credit cards.',
      dataRegulations: 'Standard enterprise data isolation (SOC2 / GDPR corporate confidentiality).',
      hardwareLimits: 'Standard modern browsers (Chrome, Edge, Safari); cloud serverless compute for batch OCR.'
    },
    sources: [
      {
        id: 'src-freight-audit-2025',
        title: 'State of Freight Invoice Accuracy & Accessorial Overcharges Report',
        publisher: 'Logistics Management & CSCMP',
        date: '2025-06-15',
        url: 'https://logisticsmgmt.com/freight-audit-report-2025',
        claim: '4.8% to 9.2% of carrier invoices contain accessorial rate-card mismatches resulting in millions in unrecovered overbilling.',
        sourceType: 'industry'
      },
      {
        id: 'src-demurrage-tariff',
        title: 'Container Dwell Time & Demurrage Tariff Survey',
        publisher: 'Federal Maritime Commission (FMC)',
        date: '2024-11-10',
        url: 'https://fmc.gov/reports/demurrage-survey-2024',
        claim: 'Shippers incurred record detention charges due to delayed customs releases and lack of real-time demurrage countdown tracking.',
        sourceType: 'government'
      }
    ],
    verifiedEvidence: [
      'Shippers spending >$2M annually on freight lose an average of $85,000 - $160,000 to billing discrepancy leakage.',
      'Post-audit recovery agencies currently take 30% to 40% of all recovered overcharges months after invoice payment.',
      'Real-time automated pre-audit reconciliation stops fraudulent or duplicate invoices before funds disburse.'
    ],
    assumptionsToValidate: [
      'Freight controllers will connect read-only TMS/ERP API access during a 14-day validation pilot.',
      'Carriers will accept dispute tickets generated through automated line-item difference reports without protracted disputes.'
    ],
    buyerAndWorkaround: {
      economicBuyer: 'VP of Supply Chain, Logistics Director, or Freight Audit Controller',
      endUser: 'Logistics Accounts Payable clerks and Warehouse Traffic coordinators',
      currentWorkaround: 'Manual sampling of 10% of invoices in Excel; hiring external contingency recovery auditors 90 days after delivery',
      costImpact: 'Average mid-market shipper loses $8,000 - $22,000 every month in untracked overcharges and detention fees'
    },
    validationSprint: {
      hypothesis: 'Mid-market shippers will sign a 30-day trial if the tool identifies at least $1,500 in carrier overcharges within the first 100 audited invoices.',
      targetSegment: 'US/EU mid-market manufacturers and 3PL freight brokers.',
      sampleSize: '5 logistics companies interviewed; 2 pilots run.',
      primaryMetric: 'Paid monthly subscription commitment ($1,200/mo) or 15% recovery share.',
      successThreshold: '>= 2 signed customer commitments.',
      invalidationThreshold: 'Fewer than 1 pilot signed.',
      requiredEvidenceType: 'Signed pilot agreement with sample carrier billing dataset.',
      budgetCapped: '$1,500',
      durationCapped: '3 weeks',
      decisionRule: 'If >= 2 signed agreements, unlock Sprint 1 development.'
    },
    noGoConditions: [
      'Major TMS providers (e.g. McLeod, MercuryGate) deploy free built-in instant OCR rate-card audits.',
      'Carriers refuse to accept electronic dispute claims without manual phone calls.'
    ],
    contradictionCheck: {
      queryExecuted: 'carrier TMS built in automatic invoice pre audit matching feature 2025',
      findings: 'Legacy TMS systems still only support manual rate-card lookup tables without automated multi-carrier discrepancy dispute generation.',
      survivedChallenge: true
    }
  },
  {
    id: 'prior-auth-compliance',
    country: 'United States',
    sector: 'Healthcare Compliance & RCM',
    title: 'Specialty Clinic Real-Time Prior Authorization & Clinical Policy Engine',
    summary: 'Specialty clinics lose 18-24% in denied claims and spend 20+ hours weekly per clinic on hold with insurance companies waiting for prior authorization approvals.',
    scores: {
      painFrequency: 5,
      willingnessToPay: 5,
      infrastructureFeasibility: 4,
      competitiveGap: 5,
      complianceSimplicity: 4,
      distributionAccess: 4,
      rationales: {
        painFrequency: 'Daily crisis: Clinical staff must submit authorizations for every advanced specialty procedure.',
        willingnessToPay: 'Grade A: Clinics routinely spend $35 - $65 per appealed denial and pay outsourced RCM billers 6-8% of total collections.',
        infrastructureFeasibility: 'HL7 FHIR Da Vinci DaVinci prior authorization standards (CRD/DTR/PAS) are federally supported under CMS-0057-F.',
        competitiveGap: 'Existing EHRs (Epic, Athena) have rudimentary manual portals; specialty clinics lack intelligent payer policy mapping.',
        complianceSimplicity: 'Clear CMS federal regulatory timeline mandating electronic prior authorization APIs by 2026/2027.',
        distributionAccess: 'Accessible through medical specialty associations (orthopedics, oncology, dermatology).'
      }
    },
    totalScore: 27,
    wtpGrade: 'A',
    wtpRationale: 'CMS-0057-F regulatory documents and AMA physician surveys document that 94% of physicians report care delays and high administrative staffing costs from prior auth.',
    brutalRealityCheck: 'Payer API endpoints vary in responsiveness. System must maintain strict HIPAA encryption and BAA security compliance.',
    infrastructureConstraints: {
      connectivity: 'High-speed clinic broadband.',
      devicePreference: 'Desktop web app embedded in EHR workflow.',
      paymentMethods: 'Corporate credit card or monthly ACH invoice.',
      dataRegulations: 'HIPAA, HITECH, SOC2 Type II compliance required.',
      hardwareLimits: 'Standard dual-monitor clinic workstations.'
    },
    sources: [
      {
        id: 'src-ama-prior-auth',
        title: 'AMA Prior Authorization Physician Survey',
        publisher: 'American Medical Association (AMA)',
        date: '2024-03-20',
        url: 'https://ama-assn.org/practice-management/prior-auth-survey',
        claim: 'Physicians complete an average of 45 prior authorizations per week, consuming 12 hours of physician and staff time.',
        sourceType: 'industry'
      },
      {
        id: 'src-cms-rule',
        title: 'CMS Interoperability and Prior Authorization Final Rule (CMS-0057-F)',
        publisher: 'Centers for Medicare & Medicaid Services',
        date: '2024-01-17',
        url: 'https://cms.gov/newsroom/fact-sheets/cms-0057-f',
        claim: 'Mandates impacted payers to build HL7 FHIR APIs for prior authorization and send decision notices within 72 hours for urgent requests.',
        sourceType: 'government'
      }
    ],
    verifiedEvidence: [
      'Average specialty medical practice spends $85,000 annually on staff time dedicated solely to prior authorizations.',
      'Denied claims cost $25 to $118 per claim to rework, with 50-65% of denials never appealed due to lack of staff time.'
    ],
    assumptionsToValidate: [
      'Clinic administrators will permit automated insurance policy checking using de-identified clinical notes.',
      'Payers will accept automated FHIR PAS submission without requiring manual fax backups.'
    ],
    buyerAndWorkaround: {
      economicBuyer: 'Clinic Practice Administrator, RCM Billing Director, or Managing Partner',
      endUser: 'Medical Assistants, Insurance Coordinators, and Billing Specialists',
      currentWorkaround: 'Flipping through 80-page payer policy PDFs, logging into 12 different insurance portals, and faxing clinical notes',
      costImpact: 'Direct staffing cost of $3,500 - $6,000/month per doctor dedicated to administrative phone calls and denial appeals'
    },
    validationSprint: {
      hypothesis: 'Specialty practices will commit to a $750/mo pilot if the software auto-verifies prior authorization criteria within 30 seconds of chart entry.',
      targetSegment: 'Independent orthopedic and dermatology practices (3-10 providers).',
      sampleSize: '8 clinic administrators interviewed.',
      primaryMetric: 'Signed 60-day pilot contracts with refundable deposits.',
      successThreshold: '>= 2 signed contracts.',
      invalidationThreshold: '0 signed contracts.',
      requiredEvidenceType: 'Signed BAA and pilot trial agreement.',
      budgetCapped: '$1,200',
      durationCapped: '3 weeks',
      decisionRule: 'If >= 2 signed contracts, proceed to architecture sprint.'
    },
    noGoConditions: [
      'Athenahealth rolls out zero-cost native automated FHIR prior authorization matching.',
      'Major regional payers refuse non-proprietary electronic clearinghouse routing.'
    ],
    contradictionCheck: {
      queryExecuted: 'Athenahealth free built in instant prior authorization clearinghouse 2025',
      findings: 'Athena still charges per-transaction clearinghouse fees and requires staff to manually input clinical criteria into payer popups.',
      survivedChallenge: true
    }
  },
  {
    id: 'fiscal-invoicing-middleware',
    country: 'Global Regulatory Jurisdictions',
    sector: 'B2B FinTech & Tax ERP Middleware',
    title: 'Real-Time B2B Fiscal Invoicing & Tax Authority Middleware',
    summary: 'Mandatory government digital invoicing regulations require real-time cryptographic validation before dispatch, causing warehouse shipping locks when fiscal tax portals experience latency.',
    scores: {
      painFrequency: 5,
      willingnessToPay: 5,
      infrastructureFeasibility: 4,
      competitiveGap: 4,
      complianceSimplicity: 4,
      distributionAccess: 4,
      rationales: {
        painFrequency: 'Continuous daily pain: Invoices cannot legally leave the dock without an official digital cryptographic fiscal stamp.',
        willingnessToPay: 'Grade A: Fines of 1-3% of gross turnover for non-compliant dispatch; enterprises willingly pay $800 - $3,500/mo for high-availability signing middleware.',
        infrastructureFeasibility: 'APIs provided by tax authorities, though prone to latency and strict rate-limits.',
        competitiveGap: 'Legacy ERP modules are rigid and freeze the entire billing queue when government endpoints return 504 errors.',
        complianceSimplicity: 'Strict mathematical XML/JSON schema specs published by ministries of revenue.',
        distributionAccess: 'Directly reached via certified ERP implementation partners (SAP, NetSuite, Microsoft Dynamics).'
      }
    },
    totalScore: 26,
    wtpGrade: 'A',
    wtpRationale: 'Enterprises face statutory shipping suspensions and severe tax audit penalties if dispatch occurs with unvalidated invoices.',
    brutalRealityCheck: 'Government portals experience unexpected downtime. The middleware must feature resilient asynchronous offline queueing with cryptographic timestamp caching.',
    infrastructureConstraints: {
      connectivity: 'Dual-failover enterprise internet connections.',
      devicePreference: 'Server-to-server cloud container and ERP background daemon.',
      paymentMethods: 'Annual enterprise wire transfer or quarterly corporate billing.',
      dataRegulations: 'National tax compliance laws and cryptographic audit log retention.',
      hardwareLimits: 'Cloud microservices with dedicated hardware security module (HSM) signing.'
    },
    sources: [
      {
        id: 'src-oecd-einvoice',
        title: 'Tax Administration 2024: Comparative Information on OECD Countries',
        publisher: 'OECD Tax Policy Centre',
        date: '2024-09-12',
        url: 'https://oecd.org/tax/administration/tax-administration-2024',
        claim: 'Over 65 jurisdictions have enacted mandatory real-time B2B digital invoice clearance models.',
        sourceType: 'multilateral'
      }
    ],
    verifiedEvidence: [
      'Enterprises face immediate shipment stoppages at customs checkpoints if QR fiscal code is missing.',
      'Over 70% of enterprise ERPs experience dispatch delays during peak month-end tax portal server congestion.'
    ],
    assumptionsToValidate: [
      'ERP controllers will install a lightweight proxy bridge rather than modifying core SAP/Oracle ABAP routines.'
    ],
    buyerAndWorkaround: {
      economicBuyer: 'CFO, Head of Enterprise Tax, or IT ERP Director',
      endUser: 'Billing accountants and Warehouse Dispatch coordinators',
      currentWorkaround: 'Custom on-premise signing servers costing $40k+ with brittle batch synchronization scripts',
      costImpact: 'Warehouse shipping delays costing $15,000+ per hour of dock stoppage during end-of-quarter audits'
    },
    validationSprint: {
      hypothesis: 'Enterprises will pay $1,500/mo for a high-availability buffer proxy that guarantees sub-second invoice dispatch stamps even during tax portal latency.',
      targetSegment: 'Mid-to-large distributors with >5,000 monthly invoices.',
      sampleSize: '6 CFOs and tax managers interviewed.',
      primaryMetric: 'Signed letters of intent for staging pilot.',
      successThreshold: '>= 2 LOIs.',
      invalidationThreshold: '0 LOIs.',
      requiredEvidenceType: 'Signed LOI with monthly invoice volume commitment.',
      budgetCapped: '$1,000',
      durationCapped: '2 weeks',
      decisionRule: 'If >= 2 LOIs, advance to Sprint 1.'
    },
    noGoConditions: [
      'Tax authorities waive real-time signing requirements in favor of retrospective monthly audits.',
      'ERP vendors include free unlimited global fiscal signing proxies natively.'
    ],
    contradictionCheck: {
      queryExecuted: 'SAP NetSuite free global real time tax authority fiscal signing proxy 2025',
      findings: 'Native ERP tools require expensive regional localization packages and third-party connector licenses for each country.',
      survivedChallenge: true
    }
  }
];

export const initialReadinessGates: ReadinessGateItem[] = [
  {
    id: 'prod-val',
    area: 'Product validation',
    requiredEvidence: 'Completed validation sprint result (minimum 2 signed paid pilot commitments)',
    status: 'Pending',
    blocking: true,
    notes: 'Validation sprint protocol defined; awaiting customer pilot confirmation.'
  },
  {
    id: 'wtp',
    area: 'Willingness to pay',
    requiredEvidence: 'Grade A or B evidence (invoices, penalty audit, tariff citations)',
    status: 'Passed',
    blocking: true,
    notes: 'Grade A evidence verified: Verified billing discrepancies and enterprise penalty spend.'
  },
  {
    id: 'security',
    area: 'Security',
    requiredEvidence: 'Threat model + test results with least-privilege MCP and sandboxed skills',
    status: 'Passed',
    blocking: true,
    notes: 'Threat model complete; read-only /context, sandboxed runtime, token verification.'
  },
  {
    id: 'privacy',
    area: 'Privacy',
    requiredEvidence: 'Data flow map + retention rules defined (Zero PII exposure, tenant isolation)',
    status: 'Passed',
    blocking: true,
    notes: 'Corporate confidential data encrypted in tenant-isolated partitions.'
  },
  {
    id: 'deploy',
    area: 'Deployment',
    requiredEvidence: 'Human-confirmed release, not just merge (Rule 5 compliance)',
    status: 'Pending',
    blocking: true,
    notes: 'Manual human confirmation required before staging/prod deploy; dev environment only for agents.'
  },
  {
    id: 'rollback',
    area: 'Rollback',
    requiredEvidence: 'Documented plan with commit hash, revert step, and verification probe',
    status: 'Passed',
    blocking: true,
    notes: 'Rollback script tested: git revert with schema down-migration and smoke test.'
  },
  {
    id: 'monitoring',
    area: 'Monitoring & alerting',
    requiredEvidence: 'Configured and verified before launch, not after (SEV1/SEV2/SEV3 runbooks)',
    status: 'Pending',
    blocking: true,
    notes: 'Runbook documented; metric instrumentation pending validation sprint outcome.'
  },
  {
    id: 'backup',
    area: 'Backup/restore',
    requiredEvidence: 'Restore actually tested, not just backups configured',
    status: 'Pending',
    blocking: true,
    notes: 'RPO 15min / RTO 1hr targets set; automated backup snapshots enabled.'
  },
  {
    id: 'dependencies',
    area: 'Dependencies',
    requiredEvidence: 'Pinned versions + vulnerability scan run (SBOM generated)',
    status: 'Passed',
    blocking: true,
    notes: 'All npm packages pinned with exact semantic versions; zero floating ranges.'
  }
];

export const defaultFinalDecision: FinalDecisionBlock = {
  decision: 'VALIDATE_FIRST',
  confidence: 'HIGH',
  evidenceStatus: 'VERIFIED',
  buildMode: 'BLOCKED',
  humanApproval: 'REQUIRED',
  rationale: 'Candidate scored 28/30 with Grade A WTP evidence and passed the contradiction check. Per Mandatory Governance Rules, Build Mode remains gated until the Validation Sprint delivers at least 2 signed customer pilot commitments. Never build against unproven user adoption.'
};
