export interface SourceItem {
  id: string;
  title: string;
  publisher: string;
  date: string;
  url: string;
  claim: string;
  sourceType: 'government' | 'regulator' | 'multilateral' | 'industry' | 'academic';
}

export interface RubricScore {
  painFrequency: number; // 1-5
  willingnessToPay: number; // 1-5
  infrastructureFeasibility: number; // 1-5
  competitiveGap: number; // 1-5
  complianceSimplicity: number; // 1-5
  distributionAccess: number; // 1-5
  rationales: {
    painFrequency: string;
    willingnessToPay: string;
    infrastructureFeasibility: string;
    competitiveGap: string;
    complianceSimplicity: string;
    distributionAccess: string;
  };
}

export type WtpGrade = 'A' | 'B' | 'C';

export interface Candidate {
  id: string;
  country: string;
  sector: string;
  title: string;
  summary: string;
  scores: RubricScore;
  totalScore: number;
  wtpGrade: WtpGrade;
  wtpRationale: string;
  brutalRealityCheck: string;
  infrastructureConstraints: {
    connectivity: string;
    devicePreference: string;
    paymentMethods: string;
    dataRegulations: string;
    hardwareLimits: string;
  };
  sources: SourceItem[];
  verifiedEvidence: string[];
  assumptionsToValidate: string[];
  buyerAndWorkaround: {
    economicBuyer: string;
    endUser: string;
    currentWorkaround: string;
    costImpact: string;
  };
  validationSprint: {
    hypothesis: string;
    targetSegment: string;
    sampleSize: string;
    primaryMetric: string;
    successThreshold: string;
    invalidationThreshold: string;
    requiredEvidenceType: string;
    budgetCapped: string;
    durationCapped: string;
    decisionRule: string;
  };
  noGoConditions: string[];
  contradictionCheck: {
    queryExecuted: string;
    findings: string;
    survivedChallenge: boolean;
  };
}

export interface CandidateSearchLog {
  queriesExecuted: string[];
  searchDateTime: string;
  candidatesIdentified: string[];
  candidatesExcluded: { name: string; reason: string }[];
}

export interface WorkerContract {
  task_id: string;
  agent_role: 'orchestrator' | 'researcher' | 'coder' | 'reviewer' | 'debugger';
  capability_token: string;
  input: Record<string, unknown>;
  output: Record<string, unknown>;
  status: 'queued' | 'running' | 'success' | 'failed' | 'timeout';
  retry_count: number;
  max_retries: number;
  timeout_seconds: number;
  idempotency_key: string;
  cost_estimate_usd: number;
  created_at: string;
  updated_at: string;
}

export interface GatekeeperAttempt {
  attemptNumber: number;
  reviewerScore: number; // 1-5
  reviewerRemarks: string;
  citations: string[];
  severity: 'None' | 'Low' | 'Medium' | 'High' | 'Critical';
  debuggerAction: string;
  timestamp: string;
}

export interface ReadinessGateItem {
  id: string;
  area: string;
  requiredEvidence: string;
  status: 'Pending' | 'Passed';
  blocking: boolean;
  notes: string;
}

export interface FinalDecisionBlock {
  decision: 'BUILD' | 'VALIDATE_FIRST' | 'RESEARCH_FURTHER' | 'ADAPT_EXISTING' | 'PARK' | 'REJECT';
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  evidenceStatus: 'VERIFIED' | 'PARTIALLY VERIFIED' | 'INSUFFICIENT';
  buildMode: 'ALLOWED' | 'BLOCKED';
  humanApproval: 'NOT REQUIRED YET' | 'REQUIRED' | 'PENDING' | 'GRANTED';
  rationale: string;
}
